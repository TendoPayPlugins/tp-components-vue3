import { Ref } from 'vue';
type __VLS_Props = {
    shortcuts: boolean | (() => {
        label: string;
        atClick: () => Date[];
    }[]);
    close?: (ref?: Ref | HTMLElement) => void;
    asRange: boolean;
    asSingle: boolean;
    i18n: {
        today: string;
        yesterday: string;
        past: (period: number) => string;
        currentMonth: string;
        pastMonth: string;
    };
};
declare const __VLS_export: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
