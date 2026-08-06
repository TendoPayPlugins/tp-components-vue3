declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    value: {
        type: StringConstructor;
        default: string;
    };
    hide: {
        type: BooleanConstructor;
        default: boolean;
    };
    dataTest: {
        type: StringConstructor;
        required: true;
    };
    label: {
        type: StringConstructor;
        default: null;
        required: false;
    };
    resultMessage: {
        type: StringConstructor;
        default: string;
    };
}>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    copy: (...args: any[]) => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    value: {
        type: StringConstructor;
        default: string;
    };
    hide: {
        type: BooleanConstructor;
        default: boolean;
    };
    dataTest: {
        type: StringConstructor;
        required: true;
    };
    label: {
        type: StringConstructor;
        default: null;
        required: false;
    };
    resultMessage: {
        type: StringConstructor;
        default: string;
    };
}>> & Readonly<{
    onCopy?: ((...args: any[]) => any) | undefined;
}>, {
    label: string;
    value: string;
    hide: boolean;
    resultMessage: string;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
