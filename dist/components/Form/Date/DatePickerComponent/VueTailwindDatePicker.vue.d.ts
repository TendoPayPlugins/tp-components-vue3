import { Dayjs } from 'dayjs';
interface Props {
    noInput?: boolean;
    overlay?: boolean;
    asSingle?: boolean;
    useRange?: boolean;
    placeholder?: string;
    i18n?: string;
    inputClasses?: string;
    disabled?: boolean;
    disableInRange?: boolean;
    disableDate?: boolean | ((date: Date) => boolean);
    autoApply?: boolean;
    shortcuts?: boolean | (() => {
        label: string;
        atClick: () => Date[];
    }[]);
    separator?: string;
    formatter?: {
        date: string;
        month: string;
        preview: string;
    };
    startFrom?: Date;
    weekdaysSize?: string;
    weekNumber?: boolean;
    options?: {
        shortcuts: {
            today: string;
            yesterday: string;
            past: (period: number) => string;
            currentMonth: string;
            pastMonth: string;
        };
        footer: {
            apply: string;
            cancel: string;
        };
    };
    time: boolean;
    teleport?: boolean;
    modelValue: [Date, Date] | {
        start: Date | string;
        end: Date | string;
    } | {
        startDate: Date | string;
        endDate: Date | string;
    } | string;
}
declare function clearPicker(): void;
declare var __VLS_22: {
    value: string;
    placeholder: string;
    clear: typeof clearPicker;
}, __VLS_24: {
    value: string;
};
type __VLS_Slots = {} & {
    default?: (props: typeof __VLS_22) => any;
} & {
    inputIcon?: (props: typeof __VLS_24) => any;
};
declare const __VLS_base: import('vue').DefineComponent<Props, {
    clearPicker: typeof clearPicker;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {} & {
    "update:modelValue": (value: string | string[] | Dayjs[] | Record<string, string>) => any;
    selectMonth: (value: Dayjs) => any;
    selectYear: (value: Dayjs) => any;
    selectTime: (value: Dayjs) => any;
    selectRightMonth: (value: Dayjs) => any;
    selectRightYear: (value: Dayjs) => any;
    clickPrev: (value: Dayjs) => any;
    clickNext: (value: Dayjs) => any;
    clickRightPrev: (value: Dayjs) => any;
    clickRightNext: (value: Dayjs) => any;
}, string, import('vue').PublicProps, Readonly<Props> & Readonly<{
    "onUpdate:modelValue"?: ((value: string | string[] | Dayjs[] | Record<string, string>) => any) | undefined;
    onSelectMonth?: ((value: Dayjs) => any) | undefined;
    onSelectYear?: ((value: Dayjs) => any) | undefined;
    onSelectTime?: ((value: Dayjs) => any) | undefined;
    onSelectRightMonth?: ((value: Dayjs) => any) | undefined;
    onSelectRightYear?: ((value: Dayjs) => any) | undefined;
    onClickPrev?: ((value: Dayjs) => any) | undefined;
    onClickNext?: ((value: Dayjs) => any) | undefined;
    onClickRightPrev?: ((value: Dayjs) => any) | undefined;
    onClickRightNext?: ((value: Dayjs) => any) | undefined;
}>, {
    modelValue: [Date, Date] | {
        start: Date | string;
        end: Date | string;
    } | {
        startDate: Date | string;
        endDate: Date | string;
    } | string;
    placeholder: string;
    disabled: boolean;
    options: {
        shortcuts: {
            today: string;
            yesterday: string;
            past: (period: number) => string;
            currentMonth: string;
            pastMonth: string;
        };
        footer: {
            apply: string;
            cancel: string;
        };
    };
    time: boolean;
    shortcuts: boolean | (() => {
        label: string;
        atClick: () => Date[];
    }[]);
    i18n: string;
    weekNumber: boolean;
    disableDate: boolean | ((date: Date) => boolean);
    formatter: {
        date: string;
        month: string;
        preview: string;
    };
    separator: string;
    inputClasses: string;
    disableInRange: boolean;
    autoApply: boolean;
    startFrom: Date;
    weekdaysSize: string;
    teleport: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
