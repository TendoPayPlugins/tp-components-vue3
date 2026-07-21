declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    options: {
        type: ArrayConstructor;
        default: () => never[];
    };
    legend: {
        type: StringConstructor;
        required: false;
        default: null;
    };
    description: {
        type: StringConstructor;
        required: false;
        default: null;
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
        required: true;
    };
}>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:modelValue": (value: unknown[] | null) => any;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    options: {
        type: ArrayConstructor;
        default: () => never[];
    };
    legend: {
        type: StringConstructor;
        required: false;
        default: null;
    };
    description: {
        type: StringConstructor;
        required: false;
        default: null;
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
        required: true;
    };
}>> & Readonly<{
    "onUpdate:modelValue"?: ((value: unknown[] | null) => any) | undefined;
}>, {
    showError: boolean;
    v: Record<string, any>;
    options: unknown[];
    legend: string;
    description: string;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
