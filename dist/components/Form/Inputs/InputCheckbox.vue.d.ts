declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    label: {
        type: StringConstructor;
        default: null;
        required: false;
    };
    v: {
        type: ObjectConstructor;
        default: () => void;
    };
    disabled: {
        type: BooleanConstructor;
        default: boolean;
    };
    dataTest: {
        type: StringConstructor;
        required: true;
    };
    showError: {
        type: BooleanConstructor;
        default: boolean;
    };
    modelValue: {
        type: import('vue').PropType<boolean | null>;
    };
}>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:modelValue": (value: boolean | null) => any;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    label: {
        type: StringConstructor;
        default: null;
        required: false;
    };
    v: {
        type: ObjectConstructor;
        default: () => void;
    };
    disabled: {
        type: BooleanConstructor;
        default: boolean;
    };
    dataTest: {
        type: StringConstructor;
        required: true;
    };
    showError: {
        type: BooleanConstructor;
        default: boolean;
    };
    modelValue: {
        type: import('vue').PropType<boolean | null>;
    };
}>> & Readonly<{
    "onUpdate:modelValue"?: ((value: boolean | null) => any) | undefined;
}>, {
    label: string;
    disabled: boolean;
    showError: boolean;
    v: Record<string, any>;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
