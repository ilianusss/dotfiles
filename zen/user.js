// Lets Zen read chrome/userChrome.css, which is the theme (theme/targets/zen.zsh)
user_pref("toolkit.legacyUserProfileCustomizations.stylesheets", true);

// The M1 Pro has no AV1 hardware decoder, so YouTube's AV1 streams decode on the CPU and stutter while a game runs.
// Disabling AV1 makes YouTube serve VP9, which the media engine decodes in hardware.
user_pref("media.av1.enabled", false);
