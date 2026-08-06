declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    disabled: {
        type: BooleanConstructor;
        default: boolean;
    };
    dataTest: {
        type: StringConstructor;
        required: true;
    };
    placeholder: {
        type: StringConstructor;
        default: string;
    };
    label: {
        type: StringConstructor;
        default: () => null;
    };
    v: {
        type: ObjectConstructor;
        default: () => void;
    };
    inline: {
        type: BooleanConstructor;
        default: boolean;
    };
    showError: {
        type: BooleanConstructor;
        default: boolean;
    };
    time: {
        type: BooleanConstructor;
        default: () => boolean;
    };
    disableDate: {
        type: FunctionConstructor;
        default: () => boolean;
    };
    teleport: {
        type: BooleanConstructor;
        default: boolean;
    };
    modelValue: {
        type: import('vue').PropType<unknown[]>;
    };
}>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:modelValue": (value: unknown[]) => any;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    disabled: {
        type: BooleanConstructor;
        default: boolean;
    };
    dataTest: {
        type: StringConstructor;
        required: true;
    };
    placeholder: {
        type: StringConstructor;
        default: string;
    };
    label: {
        type: StringConstructor;
        default: () => null;
    };
    v: {
        type: ObjectConstructor;
        default: () => void;
    };
    inline: {
        type: BooleanConstructor;
        default: boolean;
    };
    showError: {
        type: BooleanConstructor;
        default: boolean;
    };
    time: {
        type: BooleanConstructor;
        default: () => boolean;
    };
    disableDate: {
        type: FunctionConstructor;
        default: () => boolean;
    };
    teleport: {
        type: BooleanConstructor;
        default: boolean;
    };
    modelValue: {
        type: import('vue').PropType<unknown[]>;
    };
}>> & Readonly<{
    "onUpdate:modelValue"?: ((value: unknown[]) => any) | undefined;
}>, {
    label: string;
    placeholder: string;
    disabled: boolean;
    showError: boolean;
    v: Record<string, any>;
    time: boolean;
    disableDate: Function;
    teleport: boolean;
    inline: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
