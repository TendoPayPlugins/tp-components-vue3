declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    options: {
        type: ArrayConstructor;
        default: () => never[];
    };
    label: {
        type: StringConstructor;
        default: null;
        required: false;
    };
    v: {
        type: ObjectConstructor;
        default: () => void;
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
        type: import('vue').PropType<unknown[] | null>;
    };
}>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:modelValue": (value: unknown[] | null) => any;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    options: {
        type: ArrayConstructor;
        default: () => never[];
    };
    label: {
        type: StringConstructor;
        default: null;
        required: false;
    };
    v: {
        type: ObjectConstructor;
        default: () => void;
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
        type: import('vue').PropType<unknown[] | null>;
    };
}>> & Readonly<{
    "onUpdate:modelValue"?: ((value: unknown[] | null) => any) | undefined;
}>, {
    label: string;
    showError: boolean;
    v: Record<string, any>;
    options: unknown[];
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
