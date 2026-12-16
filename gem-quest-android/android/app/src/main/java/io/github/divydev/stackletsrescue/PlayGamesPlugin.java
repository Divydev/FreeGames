package io.github.divydev.stackletsrescue;

import android.content.Intent;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.google.android.gms.games.PlayGames;
import com.google.android.gms.games.PlayGamesSdk;
import com.google.android.gms.tasks.Task;

/**
 * Small bridge to Google Play Games Services v2 for the game's JavaScript
 * (window.Capacitor.Plugins.PlayGames): sign-in, submitting scores and showing leaderboards.
 * It does nothing until res/values/strings.xml has the real game_services_project_id.
 */
@CapacitorPlugin(name = "PlayGames")
public class PlayGamesPlugin extends Plugin {
    private static final int RC_LEADERBOARD = 9004;

    private boolean ready() {
        String id = getContext().getString(R.string.game_services_project_id);
        return id != null && id.trim().matches("[0-9]{6,}");
    }

    @Override
    public void load() {
        if (ready()) PlayGamesSdk.initialize(getContext());
    }

    @PluginMethod
    public void isReady(PluginCall call) {
        JSObject r = new JSObject();
        r.put("ready", ready());
        call.resolve(r);
    }

    /** Signs in silently if the player has used Play Games before; otherwise shows Google's sign-in. */
    @PluginMethod
    public void signIn(PluginCall call) {
        if (!ready()) { call.reject("Play Games is not set up"); return; }
        var client = PlayGames.getGamesSignInClient(getActivity());
        client.isAuthenticated().addOnCompleteListener(t -> {
            if (t.isSuccessful() && t.getResult().isAuthenticated()) { resolveSignedIn(call, true); return; }
            if (!call.getBoolean("interactive", false)) { resolveSignedIn(call, false); return; }
            client.signIn().addOnCompleteListener(s -> resolveSignedIn(call, s.isSuccessful() && s.getResult().isAuthenticated()));
        });
    }

    private void resolveSignedIn(PluginCall call, boolean ok) {
        JSObject r = new JSObject();
        r.put("signedIn", ok);
        call.resolve(r);
    }

    @PluginMethod
    public void submitScore(PluginCall call) {
        String id = call.getString("id");
        Long score = call.getLong("score");
        if (!ready() || id == null || id.isEmpty() || score == null) { call.reject("Missing leaderboard or score"); return; }
        PlayGames.getLeaderboardsClient(getActivity()).submitScore(id, score);
        call.resolve();
    }

    /** Opens one leaderboard (id given) or the list of all of them. Signs in first if needed. */
    @PluginMethod
    public void showLeaderboard(PluginCall call) {
        if (!ready()) { call.reject("Play Games is not set up"); return; }
        String id = call.getString("id");
        var client = PlayGames.getGamesSignInClient(getActivity());
        client.isAuthenticated().addOnCompleteListener(t -> {
            if (t.isSuccessful() && t.getResult().isAuthenticated()) open(call, id);
            else client.signIn().addOnCompleteListener(s -> {
                if (s.isSuccessful() && s.getResult().isAuthenticated()) open(call, id);
                else call.reject("Not signed in");
            });
        });
    }

    private void open(PluginCall call, String id) {
        var lb = PlayGames.getLeaderboardsClient(getActivity());
        Task<Intent> t = (id == null || id.isEmpty()) ? lb.getAllLeaderboardsIntent() : lb.getLeaderboardIntent(id);
        t.addOnSuccessListener(intent -> { getActivity().startActivityForResult(intent, RC_LEADERBOARD); call.resolve(); })
         .addOnFailureListener(e -> call.reject(e.getMessage()));
    }
}
