declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    placeholder: {
        type: StringConstructor;
        default: string;
    };
    label: {
        type: StringConstructor;
        default: null;
    };
    title: {
        type: StringConstructor;
        default: string;
    };
    dataTest: {
        type: StringConstructor;
        required: true;
    };
    disabled: {
        type: BooleanConstructor;
        default: boolean;
    };
    readonly: {
        type: BooleanConstructor;
        default: boolean;
    };
    v: {
        type: ObjectConstructor;
        default: () => null;
    };
    showError: {
        type: BooleanConstructor;
        default: boolean;
    };
    modelValue: {
        type: import('vue').PropType<string | null>;
    };
}>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:modelValue": (value: string | null) => any;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    placeholder: {
        type: StringConstructor;
        default: string;
    };
    label: {
        type: StringConstructor;
        default: null;
    };
    title: {
        type: StringConstructor;
        default: string;
    };
    dataTest: {
        type: StringConstructor;
        required: true;
    };
    disabled: {
        type: BooleanConstructor;
        default: boolean;
    };
    readonly: {
        type: BooleanConstructor;
        default: boolean;
    };
    v: {
        type: ObjectConstructor;
        default: () => null;
    };
    showError: {
        type: BooleanConstructor;
        default: boolean;
    };
    modelValue: {
        type: import('vue').PropType<string | null>;
    };
}>> & Readonly<{
    "onUpdate:modelValue"?: ((value: string | null) => any) | undefined;
}>, {
    label: string;
    readonly: boolean;
    placeholder: string;
    disabled: boolean;
    showError: boolean;
    v: Record<string, any>;
    title: string;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
