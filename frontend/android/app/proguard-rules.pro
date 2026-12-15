# Keep Capacitor bridge, plugins, and WebView JS interfaces
-keep class com.getcapacitor.** { *; }
-keep class com.auctionxi.app.** { *; }
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
-keepattributes *Annotation*,Signature,InnerClasses,EnclosingMethod
