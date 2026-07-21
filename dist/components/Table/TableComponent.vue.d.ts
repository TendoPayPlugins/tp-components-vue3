declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
type __VLS_WithSlots<T, S> = T & (new () => {
    $slots: S;
});
declare const __VLS_base: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    numerate: {
        type: BooleanConstructor;
        default: boolean;
    };
    goPage: {
        required: false;
        type: FunctionConstructor;
        default: () => null;
    };
    showPagination: {
        type: BooleanConstructor;
        default: boolean;
    };
    batchActions: {
        type: ArrayConstructor;
        default: null;
    };
    itemActions: {
        type: ArrayConstructor;
        default: null;
    };
    dataTest: {
        type: StringConstructor;
        required: true;
    };
}>, {
    setData: (inputData: any) => void;
    getData: () => never[];
    updateRecordById: (data: any) => void;
    setPage: (page: any) => void;
    getCurrentPage: () => any;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    numerate: {
        type: BooleanConstructor;
        default: boolean;
    };
    goPage: {
        required: false;
        type: FunctionConstructor;
        default: () => null;
    };
    showPagination: {
        type: BooleanConstructor;
        default: boolean;
    };
    batchActions: {
        type: ArrayConstructor;
        default: null;
    };
    itemActions: {
        type: ArrayConstructor;
        default: null;
    };
    dataTest: {
        type: StringConstructor;
        required: true;
    };
}>> & Readonly<{}>, {
    numerate: boolean;
    goPage: Function;
    showPagination: boolean;
    batchActions: unknown[];
    itemActions: unknown[];
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
type __VLS_Slots = {
    headers?: ((props: {}) => any) | undefined;
} & {
    rows?: ((props: {}) => any) | undefined;
} & {
    columns?: ((props: {
        class: string;
        item: never;
    }) => any) | undefined;
};
