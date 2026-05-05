import Vue from 'vue';
import VueI18n from 'vue-i18n';
import en from './en'
import zh from './zh'
import id from './id'
import es from './es'
import ni from './ni'
import {VUE_LANG} from "@/config/app";
Vue.use(VueI18n);

const i18n = new VueI18n({
    locale: VUE_LANG,
    messages: {
        zh: zh,
        en: en,
        id:id,
        es:es,
        ni:ni
    }
});

export default i18n;
