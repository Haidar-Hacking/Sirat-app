package com.haydar.raqeeb;

import android.app.Activity;
import android.app.AlertDialog;
import com.google.android.play.core.appupdate.AppUpdateInfo;
import com.google.android.play.core.appupdate.AppUpdateManager;
import com.google.android.play.core.appupdate.AppUpdateManagerFactory;
import com.google.android.play.core.appupdate.AppUpdateOptions;
import com.google.android.play.core.install.InstallStateUpdatedListener;
import com.google.android.play.core.install.model.AppUpdateType;
import com.google.android.play.core.install.model.InstallStatus;
import com.google.android.play.core.install.model.UpdateAvailability;

/** نسخة Google Play: عند فتح التطبيق يسأل المتجر عن إصدار أحدث ويعرض نافذة «يوجد تحديث». */
final class StoreUpdate {
    private static final int REQ = 7311;
    private static AppUpdateManager mgr;
    private static InstallStateUpdatedListener listener;

    static void check(final Activity a) {
        try {
            if (mgr == null) mgr = AppUpdateManagerFactory.create(a.getApplicationContext());
            mgr.getAppUpdateInfo().addOnSuccessListener(new com.google.android.gms.tasks.OnSuccessListener<AppUpdateInfo>() {
                @Override public void onSuccess(AppUpdateInfo info) {
                    try {
                        if (info.installStatus() == InstallStatus.DOWNLOADED) { ready(a); return; }
                        if (info.updateAvailability() == UpdateAvailability.UPDATE_AVAILABLE
                                && info.isUpdateTypeAllowed(AppUpdateType.FLEXIBLE)) {
                            if (listener == null) {
                                listener = new InstallStateUpdatedListener() {
                                    @Override public void onStateUpdate(com.google.android.play.core.install.InstallState s) {
                                        if (s.installStatus() == InstallStatus.DOWNLOADED) ready(a);
                                    }
                                };
                                mgr.registerListener(listener);
                            }
                            mgr.startUpdateFlowForResult(info, a, AppUpdateOptions.newBuilder(AppUpdateType.FLEXIBLE).build(), REQ);
                        }
                    } catch (android.content.IntentSender.SendIntentException | RuntimeException e) { }
                }
            });
        } catch (RuntimeException e) { }
    }

    private static void ready(final Activity a) {
        try {
            if (a.isFinishing()) return;
            new AlertDialog.Builder(a)
                .setTitle("تم تنزيل التحديث")
                .setMessage("اضغط «إعادة التشغيل» لتثبيت الإصدار الجديد من صراط المؤمنين.")
                .setPositiveButton("إعادة التشغيل", new android.content.DialogInterface.OnClickListener() {
                    @Override public void onClick(android.content.DialogInterface d, int w) { if (mgr != null) mgr.completeUpdate(); }
                })
                .setNegativeButton("لاحقاً", null).show();
        } catch (RuntimeException e) { }
    }
}
