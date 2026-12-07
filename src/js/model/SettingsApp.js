import { convertServiceLocal } from '../service/data/convertServiceLocal.js';

class SettingsApp {
    /**
     * @param settings.modelVersion
     * @param settings.appLang
     * @param settings.unlockPasscode
     * @param settings.syncNavigation
     * @param settings.externalSpeechServiceUrl
     * @param settings.lockedShowFullscreenButton show fullscreen button in locked mode
     * @param settings.lockedShowSearchButton show search button in locked mode
     * @param settings.lockedOverlayButtons overlay locked mode buttons on grid, otherwise reserve space for them
     * @param settings.lockedDarkButtons use dark appearance for locked mode buttons
     * @param settings.lockedButtonsPosition horizontal position of locked mode buttons, see SettingsApp.LOCKED_BUTTONS_POS_*
     * @param settings.lockedButtonsScale scale factor of locked mode buttons
     * @param settings.lockedButtonsBarColor background color of the space reserved for locked mode buttons if not overlaying the grid
     */
    constructor(settings) {
        settings = settings || {};
        this.modelVersion = settings.modelVersion;
        this.appLang = settings.appLang || "";
        this.unlockPasscode = settings.unlockPasscode;
        this.syncNavigation = settings.syncNavigation;
        this.externalSpeechServiceUrl = settings.externalSpeechServiceUrl;
        this.lockedShowFullscreenButton = settings.lockedShowFullscreenButton !== undefined ? settings.lockedShowFullscreenButton : true;
        this.lockedShowSearchButton = settings.lockedShowSearchButton || false;
        this.lockedOverlayButtons = settings.lockedOverlayButtons !== undefined ? settings.lockedOverlayButtons : true;
        this.lockedDarkButtons = settings.lockedDarkButtons || false;
        this.lockedButtonsPosition = settings.lockedButtonsPosition || SettingsApp.LOCKED_BUTTONS_POS_CENTER;
        this.lockedButtonsScale = settings.lockedButtonsScale || 1;
        this.lockedButtonsBarColor = settings.lockedButtonsBarColor || SettingsApp.LOCKED_BUTTONS_BAR_COLOR_DEFAULT;

        convertServiceLocal.updateDataModel(this);
    }
}

SettingsApp.LOCKED_BUTTONS_POS_LEFT = 'LEFT';
SettingsApp.LOCKED_BUTTONS_POS_CENTER = 'CENTER';
SettingsApp.LOCKED_BUTTONS_POS_RIGHT = 'RIGHT';
SettingsApp.LOCKED_BUTTONS_BAR_COLOR_DEFAULT = '#505050';

export { SettingsApp };