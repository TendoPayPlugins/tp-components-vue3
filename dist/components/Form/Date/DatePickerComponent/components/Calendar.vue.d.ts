type __VLS_Props = {
    calendar: {
        date: () => any[];
        month: string;
        year: number;
        years: () => number[];
        onPrevious: () => void;
        onNext: () => void;
        onPreviousYear: () => void;
        onNextYear: () => void;
        openMonth: () => void;
        setMonth: ($event: number) => void;
        openYear: () => void;
        setYear: ($event: number) => void;
    };
    weeks: string[];
    weekNumber: boolean;
    asRange: boolean;
};
declare const __VLS_export: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {} & {
    updateDate: (event: any) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    onUpdateDate?: ((event: any) => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
