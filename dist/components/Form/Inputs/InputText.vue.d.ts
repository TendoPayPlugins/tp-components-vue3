declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    value: {
        type: StringConstructor;
        default: null;
    };
    label: {
        type: StringConstructor;
        default: null;
    };
    readonly: {
        type: BooleanConstructor;
        default: boolean;
    };
    showError: {
        type: BooleanConstructor;
        default: boolean;
    };
    maxLength: {
        type: NumberConstructor;
        default: null;
    };
    disabled: {
        type: BooleanConstructor;
        default: boolean;
    };
    placeholder: {
        type: StringConstructor;
        default: string;
    };
    v: {
        type: ObjectConstructor;
        default: () => null;
    };
    dataTest: {
        type: StringConstructor;
        required: true;
    };
    modelValue: {
        type: import('vue').PropType<string | null>;
    };
}>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:modelValue": (value: string | null) => any;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    value: {
        type: StringConstructor;
        default: null;
    };
    label: {
        type: StringConstructor;
        default: null;
    };
    readonly: {
        type: BooleanConstructor;
        default: boolean;
    };
    showError: {
        type: BooleanConstructor;
        default: boolean;
    };
    maxLength: {
        type: NumberConstructor;
        default: null;
    };
    disabled: {
        type: BooleanConstructor;
        default: boolean;
    };
    placeholder: {
        type: StringConstructor;
        default: string;
    };
    v: {
        type: ObjectConstructor;
        default: () => null;
    };
    dataTest: {
        type: StringConstructor;
        required: true;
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
    value: string;
    maxLength: number;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
