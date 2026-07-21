declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    pagination: {
        type: ObjectConstructor;
        required: true;
        default: () => {
            current_page: number;
            last_page: number;
            to: number;
            from: number;
            total: number;
            has_prev: boolean;
            has_next: boolean;
        };
    };
    showResults: {
        type: BooleanConstructor;
        default: boolean;
    };
}>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    page: (...args: any[]) => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    pagination: {
        type: ObjectConstructor;
        required: true;
        default: () => {
            current_page: number;
            last_page: number;
            to: number;
            from: number;
            total: number;
            has_prev: boolean;
            has_next: boolean;
        };
    };
    showResults: {
        type: BooleanConstructor;
        default: boolean;
    };
}>> & Readonly<{
    onPage?: ((...args: any[]) => any) | undefined;
}>, {
    pagination: Record<string, any>;
    showResults: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
