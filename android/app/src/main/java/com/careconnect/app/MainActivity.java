package com.careconnect.app;

import com.getcapacitor.BridgeActivity;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.media.AudioAttributes;
import android.net.Uri;
import android.os.Build;
import androidx.core.app.NotificationCompat;

public class MainActivity extends BridgeActivity {
      @Override
protected void onCreate(Bundle savedInstanceState) {
    super.onCreate(savedInstanceState);

    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
        NotificationManager notificationManager =
                getSystemService(NotificationManager.class);

        Uri sound = Uri.parse("android.resource://" + getPackageName() + "/raw/care_connect_notif");

        AudioAttributes audioAttributes = new AudioAttributes.Builder()
                .setUsage(AudioAttributes.USAGE_NOTIFICATION)
                .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                .build();

        NotificationChannel channel = new NotificationChannel(
                "care_connect_channel",
                "Care Connect Notification",
                NotificationManager.IMPORTANCE_HIGH
        );

        channel.setSound(sound, audioAttributes);
        channel.enableVibration(true);
        channel.enableLights(true);

        notificationManager.createNotificationChannel(channel);
    }

    // 🔔 TEST NOTIF
    sendTestNotification();
}

}
