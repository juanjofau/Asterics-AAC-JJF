<template>
    <div>
        <div class="srow">
            <div class="eleven columns">
                <h3 class="mt-2">{{ $t('applicationLanguage') }}</h3>
                <div class="srow">
                    <label class="three columns" for="inLanguage">{{ $t('selectLanguage') }}</label>
                    <select class="five columns" id="inLanguage" v-model="appSettings.appLang" @change="saveAppSettings(appSettings)">
                        <option value="">{{ $t('automatic') }}</option>
                        <option v-for="lang in allLanguages.filter(langObject => appLanguages.includes(langObject.code))" :value="lang.code">{{lang | extractTranslationAppLang}} ({{lang.code}})</option>
                    </select>
                </div>
                <div class="srow" style="margin-bottom: 0.5em">
                    <span class="fa fa-info-circle"></span>
                    <span class="break-word">
                    <i18n path="ifTheTranslationForYourLanguageIsNotAvailable" tag="span">
                        <template v-slot:crowdin>
                            <a href="https://crowdin.com/project/asterics-grid" target="_blank">crowdin.com</a>
                        </template>
                    </i18n>
                </span>
                </div>
            </div>
        </div>
        <div class="srow">
            <div class="eleven columns">
                <h3>{{ $t('lockUserInterface') }}</h3>
                <div class="srow" style="margin-bottom: 0.5em">
                    <span class="fa fa-info-circle"></span>
                    <span class="break-word">{{ $t('lockSettingsStoredOnlyOnThisDevice') }}</span>
                </div>
                <div class="srow">
                    <label class="three columns" for="unlockPass">{{ $t('passcodeForUnlockingUserInterface') }}</label>
                    <input class="five columns" id="unlockPass" type="text" inputmode="numeric" v-model="appSettings.unlockPasscode" @input="appSettings.unlockPasscode = appSettings.unlockPasscode.replace(/\D/g, '').substring(0, 6); saveAppSettings(appSettings)" :placeholder="$t('noPasscodeBracket')"/>
                    <button class="three columns" @click="appSettings.unlockPasscode = null; saveAppSettings(appSettings)">{{ $t('reset') }}</button>
                </div>
                <div class="srow">
                    <accordion :acc-label="$t('advancedOptions')" class="eleven columns">
                        <div class="srow">
                            <input id="chkLockedShowFullscreen" type="checkbox" v-model="appSettings.lockedShowFullscreenButton" @change="saveAppSettings(appSettings)"/>
                            <label for="chkLockedShowFullscreen">{{ $t('showFullscreenButton') }}</label>
                        </div>
                        <div class="srow">
                            <input id="chkLockedShowSearch" type="checkbox" v-model="appSettings.lockedShowSearchButton" @change="saveAppSettings(appSettings)"/>
                            <label for="chkLockedShowSearch">{{ $t('showSearchButton') }}</label>
                        </div>
                        <div class="srow">
                            <input id="chkLockedOverlay" type="checkbox" v-model="appSettings.lockedOverlayButtons" @change="saveAppSettings(appSettings)"/>
                            <label for="chkLockedOverlay">{{ $t('overlayButtonsOnGrid') }}</label>
                        </div>
                        <div class="srow" v-if="!appSettings.lockedOverlayButtons">
                            <label class="three columns" for="lockedButtonsBarColor">
                                <span>{{ $t('buttonsBarColor') }}</span>
                            </label>
                            <input id="lockedButtonsBarColor" v-model="appSettings.lockedButtonsBarColor" class="five columns" type="color" @change="saveAppSettings(appSettings)">
                            <button class="three columns" @click="appSettings.lockedButtonsBarColor = SettingsApp.LOCKED_BUTTONS_BAR_COLOR_DEFAULT; saveAppSettings(appSettings)">{{ $t('reset') }}</button>
                        </div>
                        <div class="srow">
                            <input id="chkLockedDark" type="checkbox" v-model="appSettings.lockedDarkButtons" @change="saveAppSettings(appSettings)"/>
                            <label for="chkLockedDark">{{ $t('useDarkButtons') }}</label>
                        </div>
                        <div class="srow">
                            <label class="three columns" for="lockedButtonsPosition">{{ $t('buttonsPosition') }}</label>
                            <select id="lockedButtonsPosition" class="five columns" v-model="appSettings.lockedButtonsPosition" @change="saveAppSettings(appSettings)">
                                <option :value="SettingsApp.LOCKED_BUTTONS_POS_LEFT">{{ $t('positionLeft') }}</option>
                                <option :value="SettingsApp.LOCKED_BUTTONS_POS_CENTER">{{ $t('positionCenter') }}</option>
                                <option :value="SettingsApp.LOCKED_BUTTONS_POS_RIGHT">{{ $t('positionRight') }}</option>
                            </select>
                        </div>
                        <slider-input label="buttonsScale" id="lockedButtonsScale" min="0.5" max="2" step="0.1" :decimals="1" v-model.number="appSettings.lockedButtonsScale" @change="saveAppSettings(appSettings)"/>
                    </accordion>
                </div>
            </div>
        </div>
        <div class="srow">
            <div class="eleven columns">
                <h3 class="mt-2">{{ $t('notifications') }}</h3>
                <div>
                    <slider-input :label="'intervalForRemindingMakeBackups'" unit="days" id="backupReminderInterval" min="0" max="100" step="1" v-model.number="metadata.notificationConfig.backupNotifyIntervalDays" @change="saveMetadata(metadata)"/>
                </div>
            </div>
        </div>
        <div class="srow">
            <accordion :acc-label="$t('advancedGeneralSettings')" class="eleven columns">
                <div class="srow">
                    <input id="chkSyncNavigation" type="checkbox" v-model="appSettings.syncNavigation" @change="saveAppSettings(appSettings)"/>
                    <label for="chkSyncNavigation">{{ $t('synchronizeNavigationAndLockedState') }}</label>
                </div>
            </accordion>
        </div>
    </div>
</template>

<script>
    import {i18nService} from "../../../js/service/i18nService";
    import Accordion from "../../components/accordion.vue";
    import SliderInput from '../../modals/input/sliderInput.vue';
    import { settingsSaveMixin } from './settingsSaveMixin';
    import { SettingsApp } from '../../../js/model/SettingsApp';

    export default {
        components: { SliderInput, Accordion},
        props: ["metadata", "appSettings", "userSettingsLocal"],
        mixins: [settingsSaveMixin],
        data() {
            return {
                SettingsApp: SettingsApp,
                appLanguages: i18nService.getAppLanguages(),
                allLanguages: i18nService.getAllLanguages()
            }
        },
        methods: {
        },
        async mounted() {
        }
    }
</script>

<style scoped>
    .fa-info-circle {
        color: #266697;
        margin-right: 0.25em;
    }
    h2 {
        margin-bottom: 0.5em;
    }
    h3 {
        margin-bottom: 0.5em;
    }
    .srow {
        margin-bottom: 1.5em;
    }
</style>