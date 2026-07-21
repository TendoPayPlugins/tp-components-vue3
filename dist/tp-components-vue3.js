import { useModel as ft, watch as rt, openBlock as d, createElementBlock as h, createTextVNode as _, toDisplayString as S, createCommentVNode as k, createElementVNode as u, withDirectives as J, normalizeClass as I, vModelText as Tt, createVNode as $, unref as z, renderSlot as X, Fragment as Y, renderList as K, mergeModels as tt, ref as B, onMounted as re, withKeys as na, nextTick as It, computed as nt, withCtx as P, createBlock as j, resolveDynamicComponent as Bt, vModelCheckbox as oa, vModelRadio as ci, reactive as Se, vModelSelect as ra, inject as ca, defineComponent as Pt, vShow as mt, withModifiers as gt, TransitionGroup as li, Transition as ce, onUnmounted as Ae, watchEffect as Le, isProxy as di, provide as xt, mergeProps as ze, Teleport as Ce, normalizeStyle as ui, resolveComponent as Rt, onBeforeUnmount as la } from "vue";
import { ExclamationCircleIcon as Yt, DocumentDuplicateIcon as hi, EyeIcon as mi, ChevronDownIcon as He } from "@heroicons/vue/24/outline";
import { SwitchGroup as fi, SwitchLabel as Zt, Switch as pi, Popover as vi, PopoverOverlay as gi, PopoverButton as yi, PopoverPanel as bi, Menu as da, MenuButton as ua, MenuItems as ha, MenuItem as ma, TransitionRoot as xi, Dialog as wi, TransitionChild as We, DialogPanel as ki, DialogTitle as $i } from "@headlessui/vue";
import { CheckCircleIcon as Mi, ExclamationTriangleIcon as Si, XCircleIcon as Ai, InformationCircleIcon as zi, XMarkIcon as Ci, ChevronLeftIcon as Ri, ChevronRightIcon as Ti, PauseIcon as Vi, PlayIcon as Di, ArrowPathIcon as Ei } from "@heroicons/vue/20/solid";
import p from "dayjs";
import ji from "dayjs/plugin/utc";
import Ii from "dayjs/plugin/timezone";
import Bi from "dayjs/plugin/localeData";
import Oi from "dayjs/plugin/localizedFormat";
import Pi from "dayjs/plugin/customParseFormat";
import Yi from "dayjs/plugin/isToday";
import Li from "dayjs/plugin/isBetween";
import Hi from "dayjs/plugin/duration";
import Wi from "dayjs/plugin/weekOfYear";
import { ArrowDownIcon as Ue, XMarkIcon as Ui, DocumentDuplicateIcon as Ni, QuestionMarkCircleIcon as Fi, UserIcon as qi, CheckIcon as Xi, NoSymbolIcon as Ki, ChevronLeftIcon as Zi, ChevronRightIcon as Gi, Cog6ToothIcon as Qi, ChevronUpIcon as Ji, ChevronDownIcon as _i } from "@heroicons/vue/24/solid";
const ts = ["data-test"], es = {
  key: 0,
  class: "tc-text-red-500"
}, as = { class: "tc-relative tc-mt-2 tc-rounded-md tc-shadow-sm" }, is = ["data-test", "disabled", "max", "min", "placeholder", "readonly", "step"], ss = { class: "tc-mt-2 tc-text-sm tc-text-gray-500 dark:tc-text-gray-400" }, ns = { class: "tc-mt-2 tc-text-sm tc-text-green-600 dark:tc-text-green-400" }, os = {
  key: 1,
  class: "block tc-mb-2"
}, rs = ["data-test"], $d = {
  __name: "InputNumber",
  props: /* @__PURE__ */ tt({
    label: {
      type: String,
      default: null
    },
    readonly: {
      type: Boolean,
      default: !1
    },
    placeholder: {
      type: String,
      default: ""
    },
    min: {
      type: Number,
      default: null
    },
    max: {
      type: Number,
      default: null
    },
    step: {
      type: Number,
      default: 1
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    showError: {
      type: Boolean,
      default: !0
    },
    v: {
      type: Object,
      default: () => {
      }
    },
    dataTest: {
      type: String,
      required: !0
    }
  }, {
    modelValue: { required: !1, default: null, type: Number },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ tt(["update:modelValue"], ["update:modelValue"]),
  setup(t, { emit: i }) {
    const a = ft(t, "modelValue"), e = i, n = () => {
      e("update:modelValue", a.value);
    };
    return rt(a, n), (s, r) => (d(), h("div", null, [
      t.label ? (d(), h("label", {
        key: 0,
        "data-test": t.dataTest + "-label",
        class: "tc-block tc-mb-2 tc-text-base tc-font-medium tc-text-gray-900 dark:tc-text-white",
        for: "number-input"
      }, [
        _(S(t.label) + " ", 1),
        t.v?.required ? (d(), h("span", es, "*")) : k("", !0)
      ], 8, ts)) : k("", !0),
      u("div", as, [
        J(u("input", {
          id: "number-input",
          "onUpdate:modelValue": r[0] || (r[0] = (c) => a.value = c),
          class: I(["tc-block tc-w-full tc-rounded-md tc-border-0 tc-py-1.5 tc-ring-1 tc-ring-inset tc-ring-gray-300 sm:tc-text-sm sm:tc-leading-6 focus:tc-ring-2 focus:tc-ring-inset", {
            "tc-text-red-900 tc-ring-red-300 placeholder:tc-text-red-300 focus:tc-ring-2 focus:tc-ring-inset focus:tc-ring-red-500": t.v?.$invalid,
            "tc-text-gray-900 tc-shadow-sm placeholder:tc-text-gray-400 focus:tc-ring-2 focus:tc-ring-inset focus:tc-ring-tonik-purple": !t.v?.$invalid,
            disabled: t.disabled
          }]),
          "data-test": t.dataTest + "-input",
          disabled: t.disabled,
          max: t.max,
          min: t.min,
          placeholder: t.placeholder,
          readonly: t.readonly,
          step: t.step,
          "aria-describedby": "helper-text-explanation",
          type: "number",
          onInput: n
        }, null, 42, is), [
          [Tt, a.value]
        ]),
        t.v?.$invalid ? (d(), h("div", {
          key: 0,
          class: I(`tc-absolute tc-right-2 ${t.label ? "tc-top-9" : "tc-top-2"}`)
        }, [
          $(z(Yt), { class: "tc-size-5 tc-text-red-500" })
        ], 2)) : k("", !0)
      ]),
      u("p", ss, [
        X(s.$slots, "info")
      ]),
      u("p", ns, [
        X(s.$slots, "success")
      ]),
      t.showError && t.v?.$invalid ? (d(), h("span", os, [
        (d(!0), h(Y, null, K(t.v?.$silentErrors, (c, o) => (d(), h("p", {
          key: o,
          class: "tc-mt-2 tc-text-sm tc-text-red-600 dark:tc-text-red-400"
        }, [
          u("span", {
            "data-test": t.dataTest + "-email-error" + c.$uid,
            class: "tc-font-medium"
          }, S(c.$message), 9, rs)
        ]))), 128))
      ])) : k("", !0)
    ]));
  }
}, cs = { class: "tc-relative" }, ls = ["data-test"], ds = {
  key: 0,
  class: "tc-text-red-500"
}, us = { class: "tc-relative tc-rounded-md tc-shadow-sm" }, hs = ["data-test", "disabled", "maxlength", "placeholder", "readonly"], ms = { class: "tc-mt-2 tc-text-sm tc-text-gray-500 dark:tc-text-gray-400" }, fs = { class: "tc-mt-2 tc-text-sm tc-text-green-600 dark:tc-text-green-400" }, ps = {
  key: 2,
  class: "block tc-mb-2"
}, vs = ["data-test"], Md = {
  __name: "InputEmail",
  props: /* @__PURE__ */ tt({
    label: {
      type: String,
      default: null
    },
    value: {
      type: String,
      default: null
    },
    readonly: {
      type: Boolean,
      default: !1
    },
    placeholder: {
      type: String,
      default: "you@example.com"
    },
    maxLength: {
      type: Number,
      default: null
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    showError: {
      type: Boolean,
      default: !0
    },
    v: {
      type: Object,
      default: () => null
    },
    dataTest: {
      type: String,
      required: !0
    }
  }, {
    modelValue: { type: String, required: !1, default: null },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ tt(["update:modelValue"], ["update:modelValue"]),
  setup(t, { emit: i }) {
    const a = ft(t, "modelValue"), e = i, n = () => {
      e("update:modelValue", a.value);
    };
    return rt(a, n), (s, r) => (d(), h("div", cs, [
      t.label ? (d(), h("label", {
        key: 0,
        "data-test": t.dataTest + "-label",
        class: "tc-block tc-mb-2 tc-text-sm tc-font-medium tc-text-gray-900 dark:tc-text-white",
        for: "number-input"
      }, [
        _(S(t.label) + " ", 1),
        t.v?.required ? (d(), h("span", ds, "*")) : k("", !0)
      ], 8, ls)) : k("", !0),
      u("div", us, [
        J(u("input", {
          id: "email-input",
          "onUpdate:modelValue": r[0] || (r[0] = (c) => a.value = c),
          class: I(["tc-block tc-w-full tc-rounded-md tc-border-0 tc-py-1.5 tc-ring-1 tc-ring-inset tc-ring-gray-300 sm:tc-text-sm sm:tc-leading-6 focus:tc-ring-2 focus:tc-ring-inset", {
            "tc-text-red-900 tc-ring-red-300 placeholder:tc-text-red-300 focus:tc-ring-2 focus:tc-ring-inset focus:tc-ring-red-500": t.v?.$invalid,
            "tc-text-gray-900 tc-shadow-sm placeholder:tc-text-gray-400 focus:tc-ring-2 focus:tc-ring-inset focus:tc-ring-tonik-purple": !t.v?.$invalid,
            disabled: t.disabled
          }]),
          "data-test": t.dataTest + "-input",
          disabled: t.disabled,
          maxlength: t.maxLength,
          placeholder: t.placeholder,
          readonly: t.readonly,
          "aria-describedby": "helper-text-explanation",
          type: "email",
          onChange: n
        }, null, 42, hs), [
          [Tt, a.value]
        ])
      ]),
      t.v?.$invalid ? (d(), h("div", {
        key: 1,
        class: I(`tc-absolute tc-right-2 ${t.label ? "tc-top-9" : "tc-top-2"}`)
      }, [
        $(z(Yt), { class: "tc-size-5 tc-text-red-500" })
      ], 2)) : k("", !0),
      u("p", ms, [
        X(s.$slots, "info")
      ]),
      u("p", fs, [
        X(s.$slots, "success")
      ]),
      t.showError && t.v?.$invalid ? (d(), h("span", ps, [
        (d(!0), h(Y, null, K(t.v?.$silentErrors, (c, o) => (d(), h("p", {
          key: o,
          class: "tc-mt-2 tc-text-sm tc-text-red-600 dark:tc-text-red-400"
        }, [
          u("span", {
            "data-test": t.dataTest + "-email-error" + c.$uid,
            class: "tc-font-medium"
          }, S(c.$message), 9, vs)
        ]))), 128))
      ])) : k("", !0)
    ]));
  }
}, gs = { class: "relative" }, ys = ["data-test", "for"], bs = {
  key: 0,
  class: "tc-text-red-500"
}, xs = ["placeholder"], ws = ["disabled", "readonly", "placeholder"], ks = {
  key: 4,
  class: "block tc-mb-2"
}, $s = ["data-test"], Sd = {
  __name: "InputPhoneNumber",
  props: /* @__PURE__ */ tt({
    placeholder: {
      type: String,
      default: "starts with 09"
    },
    label: {
      type: String,
      default: null
    },
    title: {
      type: String,
      default: "Mobile Number"
    },
    dataTest: {
      type: String,
      required: !0
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    readonly: {
      type: Boolean,
      default: !1
    },
    v: {
      type: Object,
      default: () => null
    },
    showError: {
      type: Boolean,
      default: !0
    }
  }, {
    modelValue: { type: String, required: !1, default: null },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ tt(["error", "close", "update:modelValue"], ["update:modelValue"]),
  setup(t, { emit: i }) {
    const a = /(\w)(\w{3})(\w{3})(\w{4})/, e = B(), n = ft(t, "modelValue"), s = B(), r = B(!1), c = t, o = i, l = B(""), m = B(!1), f = (L) => {
      const Z = L.key;
      if (/^\d+$/.test(Z) === !1)
        L.preventDefault();
      else
        return !0;
    }, v = (L) => `${L}`.replace(/\D/g, "").substring(0, 12), M = (L) => v(L).substring(0, 11).padEnd(11, "").replace(a, "$1$2-$3-$4"), C = () => {
      const L = v(s.value).replace(/^63/, "0");
      l.value = M(L);
    }, V = () => {
      r.value = !0, It(() => {
        e.value.focus();
      });
    }, N = () => {
      const L = v(s.value).replace(/^63/, "0");
      l.value = M(L), r.value = !1, o("close");
    };
    rt(n, () => {
      s.value = n.value, C();
    });
    const et = (L) => {
      const Z = v(L).substring(0, 11);
      return Z.startsWith("0") ? Z.replace(a, "+63 ($2) $3 $4") : Z.replace(a, "$1 ($2) $3 $4");
    }, U = (L) => !L || `${L}`.localeCompare(c.placeholder) === 0, H = (L, Z = null, it = null, kt = null) => {
      if (Z) {
        let F = U(L) ? 0 : Z.selectionStart;
        F >= 11 && (F = 13), !m.value && (F === 4 || F === 8) && ++F, U(L) ? window.setTimeout(() => {
          T(Z, F);
        }, 0) : It(() => {
          T(Z, F);
        });
      }
      if (it && kt) {
        this[it] = et(L), this[kt] = M(L), o("update:modelValue", this[it]);
        return;
      }
      s.value = et(L), l.value = M(L), o("update:modelValue", s.value);
    }, T = (L, Z) => {
      L.setSelectionRange && (L.focus(), L.setSelectionRange(Z, Z, "forward"));
    };
    return re(() => {
      C();
    }), (L, Z) => (d(), h("div", gs, [
      t.label ? (d(), h("label", {
        key: 0,
        "data-test": t.dataTest + "-label",
        for: t.dataTest,
        class: "tc-block tc-mb-2 tc-text-base tc-font-medium tc-text-gray-900"
      }, [
        _(S(t.label) + " ", 1),
        t.v?.required ? (d(), h("span", bs, "*")) : k("", !0)
      ], 8, ys)) : k("", !0),
      r.value ? J((d(), h("input", {
        key: 1,
        ref_key: "editableField",
        ref: e,
        "onUpdate:modelValue": Z[0] || (Z[0] = (it) => l.value = it),
        placeholder: t.placeholder,
        "aria-describedby": "PhoneNumberHelp",
        class: I(["tc-text-base tc-block tc-w-full tc-rounded-md tc-border-0 tc-p-2 tc-ring-1 tc-ring-inset tc-ring-gray-300 sm:tc-leading-6 focus:tc-ring-2 focus:tc-ring-inset", {
          "tc-text-red-900 tc-ring-red-500 placeholder:tc-text-red-500 focus:tc-ring-2 focus:tc-ring-inset focus:tc-ring-red-500": t.v?.$invalid,
          "tc-text-gray-900 tc-shadow-sm placeholder:tc-text-gray-400 focus:tc-ring-2 focus:tc-ring-inset focus:tc-ring-tonik-purple": !t.v?.$invalid,
          disabled: t.disabled
        }]),
        "data-private": "",
        name: "phone",
        type: "tel",
        onBlur: N,
        onInput: Z[1] || (Z[1] = (it) => H(it.target.value, L.$refs.phoneRef)),
        onKeypress: Z[2] || (Z[2] = (it) => f(it)),
        onKeyup: na(N, ["enter"])
      }, null, 42, xs)), [
        [Tt, l.value]
      ]) : k("", !0),
      r.value ? k("", !0) : J((d(), h("input", {
        key: 2,
        "onUpdate:modelValue": Z[3] || (Z[3] = (it) => s.value = it),
        disabled: t.disabled,
        readonly: t.readonly,
        placeholder: t.placeholder,
        "aria-describedby": "PhoneNumberHelp",
        class: I(["tc-text-base tc-block tc-w-full tc-rounded-md tc-border-0 tc-p-2 tc-ring-1 tc-ring-inset tc-ring-gray-300 sm:tc-leading-6 focus:tc-ring-2 focus:tc-ring-inset", {
          "tc-text-red-900 tc-ring-red-300 placeholder:tc-text-red-300 focus:tc-ring-2 focus:tc-ring-inset focus:tc-ring-red-500": t.v?.$invalid,
          "tc-text-gray-900 tc-shadow-sm placeholder:tc-text-gray-400 focus:tc-ring-2 focus:tc-ring-inset focus:tc-ring-tonik-purple": !t.v?.$invalid,
          disabled: t.disabled
        }]),
        "data-private": "",
        name: "phone",
        type: "tel",
        onFocus: V
      }, null, 42, ws)), [
        [Tt, s.value]
      ]),
      t.v?.$invalid ? (d(), h("div", {
        key: 3,
        class: I(`tc-absolute tc-right-2 ${t.label ? "tc-top-9" : "tc-top-2"}`)
      }, [
        $(z(Yt), { class: "tc-size-5 tc-text-red-500" })
      ], 2)) : k("", !0),
      t.showError && t.v?.$invalid ? (d(), h("span", ks, [
        (d(!0), h(Y, null, K(t.v?.$silentErrors, (it, kt) => (d(), h("span", {
          key: kt,
          class: "tc-mt-2 tc-text-sm tc-text-red-600 dark:tc-text-red-400"
        }, [
          u("span", {
            "data-test": t.dataTest + "-email-error" + it?.$uid,
            class: "tc-font-medium"
          }, S(it?.$message), 9, $s)
        ]))), 128))
      ])) : k("", !0)
    ]));
  }
}, Ms = { class: "tc-relative" }, Ss = ["data-test", "for"], As = {
  key: 0,
  class: "tc-text-red-500"
}, zs = ["id", "disabled", "data-test", "placeholder", "maxlength", "readonly"], Cs = {
  key: 2,
  class: "block tc-mb-2"
}, Rs = ["data-test"], Ts = {
  __name: "InputText",
  props: /* @__PURE__ */ tt({
    value: {
      type: String,
      default: null
    },
    label: {
      type: String,
      default: null
    },
    readonly: {
      type: Boolean,
      default: !1
    },
    showError: {
      type: Boolean,
      default: !0
    },
    maxLength: {
      type: Number,
      default: null
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    placeholder: {
      type: String,
      default: ""
    },
    v: {
      type: Object,
      default: () => null
    },
    dataTest: {
      type: String,
      required: !0
    }
  }, {
    modelValue: { type: String, default: null, required: !1 },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ tt(["update:modelValue"], ["update:modelValue"]),
  setup(t, { emit: i }) {
    const a = ft(t, "modelValue"), e = i;
    return rt(a, () => {
      a.value === "" && (a.value = null), e("update:modelValue", a.value);
    }), (s, r) => (d(), h("div", Ms, [
      t.label ? (d(), h("label", {
        key: 0,
        "data-test": t.dataTest + "-label",
        for: t.dataTest,
        class: "tc-block tc-mb-2 tc-text-base tc-font-medium tc-text-gray-900"
      }, [
        _(S(t.label) + " ", 1),
        t.v?.required ? (d(), h("span", As, "*")) : k("", !0)
      ], 8, Ss)) : k("", !0),
      J(u("input", {
        id: t.dataTest,
        "onUpdate:modelValue": r[0] || (r[0] = (c) => a.value = c),
        disabled: t.disabled,
        class: I(["tc-text-base tc-block tc-w-full tc-rounded-md tc-border-0 tc-p-2 tc-ring-1 tc-ring-inset tc-ring-gray-300 sm:tc-leading-6 focus:tc-ring-2 focus:tc-ring-inset", {
          "tc-text-red-500 tc-ring-red-500 placeholder:tc-text-red-500 focus:tc-ring-2 focus:tc-ring-inset focus:tc-ring-red-500": t.v?.$invalid,
          "tc-text-gray-900 tc-shadow-sm placeholder:tc-text-gray-400 focus:tc-ring-2 focus:tc-ring-inset focus:tc-ring-tonik-purple": !t.v?.$invalid,
          disabled: t.disabled
        }]),
        "data-test": t.dataTest + "-input",
        placeholder: t.placeholder,
        maxlength: t.maxLength || null,
        readonly: t.readonly,
        type: "text"
      }, null, 10, zs), [
        [Tt, a.value]
      ]),
      t.v?.$invalid ? (d(), h("div", {
        key: 1,
        class: I(`tc-absolute tc-right-2 ${t.label ? "tc-top-10" : "tc-top-2"}`)
      }, [
        $(z(Yt), { class: "tc-size-5 tc-text-red-500" })
      ], 2)) : k("", !0),
      t.showError && t.v?.$invalid ? (d(), h("span", Cs, [
        (d(!0), h(Y, null, K(t.v?.$silentErrors, (c, o) => (d(), h("span", {
          key: o,
          class: "tc-mt-2 tc-text-sm tc-text-red-600 dark:tc-text-red-400"
        }, [
          u("span", {
            "data-test": t.dataTest + "-error" + c.$uid,
            class: "tc-font-medium"
          }, S(c.$message), 9, Rs)
        ]))), 128))
      ])) : k("", !0)
    ]));
  }
}, Vs = ["data-test"], Ds = ["data-test"], Es = {
  key: 0,
  class: "tc-block tc-mb-2"
}, js = ["data-test"], Ad = {
  __name: "InputSwitch",
  props: /* @__PURE__ */ tt({
    v: {
      type: Object,
      default: () => {
      }
    },
    enabledIcon: {
      type: Object,
      default: null
    },
    disabledIcon: {
      type: Object,
      default: null
    },
    enabledText: {
      type: String,
      default: null
    },
    disabledText: {
      type: String,
      default: null
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    dataTest: {
      type: String,
      required: !0
    },
    showError: {
      type: Boolean,
      default: !0
    }
  }, {
    modelValue: {
      required: !1,
      default: !1,
      type: [Boolean, Number, String]
    },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(t) {
    const i = ft(t, "modelValue"), a = nt({
      get: () => !!i.value,
      set: (e) => {
        i.value = e;
      }
    });
    return (e, n) => (d(), h(Y, null, [
      $(z(fi), {
        as: "div",
        class: "tc-flex tc-items-center"
      }, {
        default: P(() => [
          t.disabledText ? (d(), j(z(Zt), {
            key: 0,
            as: "span",
            class: "tc-mr-3 tc-text-sm"
          }, {
            default: P(() => [
              u("span", {
                "data-test": t.dataTest + "-disabled-text",
                class: "tc-font-medium tc-text-gray-900"
              }, S(t.disabledText), 9, Vs),
              n[1] || (n[1] = _(" " + S(" "), -1))
            ]),
            _: 1
          })) : k("", !0),
          t.disabledIcon ? (d(), j(z(Zt), {
            key: 1,
            "data-test": t.dataTest + "-disabled-icon",
            as: "span",
            class: "tc-mr-3"
          }, {
            default: P(() => [
              (d(), j(Bt(t.disabledIcon), { class: "tc-h-6 tc-w-6 tc-cursor-pointer" })),
              n[2] || (n[2] = _(" " + S(" "), -1))
            ]),
            _: 1
          }, 8, ["data-test"])) : k("", !0),
          $(z(pi), {
            modelValue: a.value,
            "onUpdate:modelValue": n[0] || (n[0] = (s) => a.value = s),
            disabled: t.disabled,
            "data-test": t.dataTest + "-switch",
            class: I([a.value ? "tc-bg-tonik-purple" : "tc-bg-gray-300", "tc-relative tc-inline-flex tc-h-6 tc-w-11 tc-flex-shrink-0 tc-cursor-pointer tc-rounded-full tc-border-2 tc-border-transparent tc-transition-colors tc-duration-200 tc-ease-in-out focus:tc-outline-none focus:tc-ring-2 focus:tc-ring-tonik-purple focus:tc-ring-offset-2"])
          }, {
            default: P(() => [
              u("span", {
                "aria-hidden": "true",
                class: I([a.value ? "tc-translate-x-5" : "tc-translate-x-0", "tc-pointer-events-none tc-inline-block tc-size-5 tc-transform tc-rounded-full tc-bg-white tc-shadow tc-ring-0 tc-transition tc-duration-200 tc-ease-in-out"])
              }, null, 2)
            ]),
            _: 1
          }, 8, ["modelValue", "disabled", "data-test", "class"]),
          t.enabledText ? (d(), j(z(Zt), {
            key: 2,
            as: "span",
            class: "tc-ml-3 tc-text-sm tc-cursor-pointer"
          }, {
            default: P(() => [
              u("span", {
                "data-test": t.dataTest + "-enabled-text",
                class: "tc-font-medium tc-text-gray-900"
              }, S(t.enabledText), 9, Ds),
              n[3] || (n[3] = _(" " + S(" "), -1))
            ]),
            _: 1
          })) : k("", !0),
          t.enabledIcon ? (d(), j(z(Zt), {
            key: 3,
            "data-test": t.dataTest + "-enabled-icon",
            as: "span",
            class: "tc-ml-3"
          }, {
            default: P(() => [
              (d(), j(Bt(t.enabledIcon), { class: "tc-h-6 tc-w-6 tc-cursor-pointer" })),
              n[4] || (n[4] = _(" " + S(" "), -1))
            ]),
            _: 1
          }, 8, ["data-test"])) : k("", !0)
        ]),
        _: 1
      }),
      t.showError && t.v?.$invalid ? (d(), h("span", Es, [
        (d(!0), h(Y, null, K(t.v?.$silentErrors, (s, r) => (d(), h("p", {
          key: r,
          class: "tc-mt-2 tc-text-sm tc-text-red-600 dark:tc-text-red-400"
        }, [
          u("span", {
            "data-test": t.dataTest + "-email-error" + s.$uid,
            class: "tc-font-medium"
          }, S(s.$message), 9, js)
        ]))), 128))
      ])) : k("", !0)
    ], 64));
  }
}, Is = ["id", "disabled", "data-test"], Bs = ["for", "data-test"], Os = {
  key: 0,
  class: "tc-text-red-500"
}, Ps = { key: 1 }, Ys = ["data-test"], Ne = {
  __name: "InputCheckbox",
  props: /* @__PURE__ */ tt({
    label: {
      type: String,
      default: null,
      required: !1
    },
    v: {
      type: Object,
      default: () => {
      }
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    dataTest: {
      type: String,
      required: !0
    },
    showError: {
      type: Boolean,
      default: !0
    }
  }, {
    modelValue: { type: Boolean, default: null, required: !1 },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ tt(["update:modelValue", "clicked"], ["update:modelValue"]),
  setup(t, { emit: i }) {
    const a = ft(t, "modelValue"), e = i, n = () => {
      e("clicked", !a.value);
    };
    return rt(a, () => {
      e("update:modelValue", a.value);
    }), (r, c) => (d(), h(Y, null, [
      J(u("input", {
        id: t.dataTest + "checkbox-label",
        "onUpdate:modelValue": c[0] || (c[0] = (o) => a.value = o),
        disabled: t.disabled,
        type: "checkbox",
        "data-test": t.dataTest + "-option",
        class: "tc-size-4 tc-rounded tc-border-gray-300 tc-text-tp-primary focus:tc-ring-tonik-purple",
        onClick: n
      }, null, 8, Is), [
        [oa, a.value]
      ]),
      t.label ? (d(), h("label", {
        key: 0,
        for: t.dataTest + "checkbox-label",
        "data-test": t.dataTest + "-label",
        class: "tc-font-medium tc-text-gray-900 tc-ml-2"
      }, [
        _(S(t.label) + " ", 1),
        t.v?.required ? (d(), h("span", Os, "*")) : k("", !0)
      ], 8, Bs)) : k("", !0),
      t.showError && t.v?.$invalid ? (d(), h("span", Ps, [
        (d(!0), h(Y, null, K(t.v?.$silentErrors, (o, l) => (d(), h("p", {
          key: l,
          class: "tc-mt-2 tc-text-sm tc-text-red-600 dark:tc-text-red-400"
        }, [
          u("span", {
            class: "tc-font-medium",
            "data-test": t.dataTest + "-email-error" + o.$uid
          }, S(o.$message), 9, Ys)
        ]))), 128))
      ])) : k("", !0)
    ], 64));
  }
}, Ls = {
  key: 0,
  class: "tc-text-base tc-font-semibold tc-leading-6 tc-text-gray-900"
}, Hs = { class: "tc-mt-6 tc-space-y-6" }, Ws = { class: "tc-flex tc-h-6 tc-items-center" }, Us = ["id", "data-test", "value"], Ns = { class: "tc-text-base tc-leading-6" }, Fs = ["data-test", "for"], qs = ["data-test"], Xs = { key: 0 }, Ks = ["data-test"], zd = {
  __name: "InputCheckboxGroup",
  props: /* @__PURE__ */ tt({
    options: {
      type: Array,
      default: () => []
    },
    label: {
      type: String,
      default: null,
      required: !1
    },
    v: {
      type: Object,
      default: () => {
      }
    },
    dataTest: {
      type: String,
      required: !0
    },
    showError: {
      type: Boolean,
      default: !0
    }
  }, {
    modelValue: { default: null, required: !1, type: Array },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ tt(["update:modelValue"], ["update:modelValue"]),
  setup(t, { emit: i }) {
    const a = ft(t, "modelValue"), e = i;
    return rt(a, () => {
      e("update:modelValue", a.value);
    }), (s, r) => (d(), h("div", null, [
      u("fieldset", null, [
        t.label ? (d(), h("legend", Ls)) : k("", !0),
        u("div", Hs, [
          (d(!0), h(Y, null, K(t.options, (c, o) => (d(), h("div", {
            key: o,
            class: "tc-relative tc-flex tc-gap-x-3"
          }, [
            u("div", Ws, [
              J(u("input", {
                id: c.value,
                "onUpdate:modelValue": r[0] || (r[0] = (l) => a.value = l),
                "data-test": t.dataTest + "-option-" + o,
                value: c.value,
                class: "tc-h-4 tc-w-4 tc-rounded tc-border-gray-300 tc-text-tp-primary focus:tc-ring-tonik-purple",
                type: "checkbox"
              }, null, 8, Us), [
                [oa, a.value]
              ])
            ]),
            u("div", Ns, [
              u("label", {
                "data-test": t.dataTest + "-label-" + o,
                for: c.index + "-label",
                class: "tc-font-medium tc-text-gray-900"
              }, S(c.label), 9, Fs),
              c.description ? (d(), h("p", {
                key: 0,
                "data-test": t.dataTest + "-description-" + o,
                class: "tc-text-gray-500"
              }, S(c.description), 9, qs)) : k("", !0)
            ])
          ]))), 128))
        ])
      ]),
      t.showError && t.v?.$invalid ? (d(), h("span", Xs, [
        (d(!0), h(Y, null, K(t.v?.$silentErrors, (c, o) => (d(), h("p", {
          key: o,
          class: "tc-mt-2 tc-text-sm tc-text-red-600 dark:tc-text-red-400"
        }, [
          u("span", {
            "data-test": t.dataTest + "-email-error" + c.$uid,
            class: "tc-font-medium"
          }, S(c.$message), 9, Ks)
        ]))), 128))
      ])) : k("", !0)
    ]));
  }
}, Zs = ["data-test"], Gs = ["data-test"], Qs = { class: "tc-mt-6 tc-space-y-6" }, Js = ["id", "data-test", "value"], _s = ["data-test", "for"], tn = { key: 0 }, en = ["data-test"], Cd = {
  __name: "InputRadio",
  props: /* @__PURE__ */ tt({
    options: {
      type: Array,
      default: () => []
    },
    legend: {
      type: String,
      required: !1,
      default: null
    },
    description: {
      type: String,
      required: !1,
      default: null
    },
    v: {
      type: Object,
      default: () => {
      }
    },
    dataTest: {
      type: String,
      required: !0
    },
    showError: {
      type: Boolean,
      default: !0
    }
  }, {
    modelValue: { default: null, type: Array, required: !0 },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ tt(["update:modelValue"], ["update:modelValue"]),
  setup(t, { emit: i }) {
    const a = ft(t, "modelValue"), e = i, n = () => {
      e("update:modelValue", a.value);
    };
    return rt(a, n), (s, r) => (d(), h("fieldset", null, [
      t.legend ? (d(), h("legend", {
        key: 0,
        "data-test": t.dataTest + "-legend",
        class: "tc-text-base tc-font-semibold tc-leading-6 tc-text-gray-900"
      }, S(t.legend), 9, Zs)) : k("", !0),
      t.description ? (d(), h("p", {
        key: 1,
        "data-test": t.dataTest + "-description",
        class: "tc-mt-1 tc-text-base tc-leading-6 tc-text-gray-600"
      }, S(t.description), 9, Gs)) : k("", !0),
      u("div", Qs, [
        (d(!0), h(Y, null, K(t.options, (c, o) => (d(), h("div", {
          key: o,
          class: "tc-flex tc-items-center tc-gap-x-3"
        }, [
          J(u("input", {
            id: c.value,
            "onUpdate:modelValue": r[0] || (r[0] = (l) => a.value = l),
            "data-test": t.dataTest + "-input-" + o,
            value: c.value,
            class: "tc-h-4 tc-w-4 tc-border-gray-300 tc-text-tp-primary focus:tc-ring-tonik-purple",
            type: "radio",
            onChange: n
          }, null, 40, Js), [
            [ci, a.value]
          ]),
          u("label", {
            "data-test": t.dataTest + "-label-" + o,
            for: c.value,
            class: "tc-block tc-text-sm tc-font-medium tc-leading-6 tc-text-gray-900"
          }, S(c.label), 9, _s),
          t.showError && t.v?.$invalid ? (d(), h("span", tn, [
            (d(!0), h(Y, null, K(t.v?.$silentErrors, (l, m) => (d(), h("p", {
              key: m,
              class: "tc-mt-2 tc-text-sm tc-text-red-600 dark:tc-text-red-400"
            }, [
              u("span", {
                "data-test": t.dataTest + "-email-error" + l.$uid,
                class: "tc-font-medium"
              }, S(l.$message), 9, en)
            ]))), 128))
          ])) : k("", !0)
        ]))), 128))
      ])
    ]));
  }
}, an = { class: "tc-flex" }, sn = { class: "tc-flex-shrink-0" }, nn = { class: "tc-ml-3" }, on = {
  key: 0,
  class: "tc-ml-auto tc-pl-3"
}, rn = { class: "-tc-mx-1.5 -tc-my-1.5" }, fa = {
  __name: "AlertDialog",
  props: {
    message: {
      type: String,
      default: ""
    },
    type: {
      type: String,
      default: "success"
    },
    close: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["close"],
  setup(t, { emit: i }) {
    const a = i, e = () => {
      a("close");
    };
    return (n, s) => (d(), h("div", {
      class: I(["tc-rounded-md tc-p-4", {
        "tc-bg-yellow-50": t.type === "warning",
        "tc-bg-green-2": t.type === "success",
        "tc-bg-error-light": t.type === "error",
        "tc-bg-info": t.type === "primary"
      }])
    }, [
      u("div", an, [
        u("div", sn, [
          t.type === "success" ? (d(), j(z(Mi), {
            key: 0,
            class: "tc-size-5 tc-text-success",
            "aria-hidden": "true"
          })) : k("", !0),
          t.type === "warning" ? (d(), j(z(Si), {
            key: 1,
            class: "tc-size-5 tc-text-yellow-400",
            "aria-hidden": "true"
          })) : k("", !0),
          t.type === "error" ? (d(), j(z(Ai), {
            key: 2,
            class: "tc-size-5 tc-text-error",
            "aria-hidden": "true"
          })) : k("", !0),
          t.type === "primary" ? (d(), j(z(zi), {
            key: 3,
            class: "tc-size-5 tc-text-tendo-blue",
            "aria-hidden": "true"
          })) : k("", !0)
        ]),
        u("div", nn, [
          u("p", {
            class: I(["tc-text-base tc-font-medium", {
              "tc-text-yellow-700": t.type === "warning",
              "tc-text-success": t.type === "success",
              "tc-text-error": t.type === "error",
              "tc-text-tendo-blue": t.type === "primary"
            }])
          }, S(t.message), 3),
          X(n.$slots, "default", { class: "tc-mt-2 tc-text-base" })
        ]),
        t.close ? (d(), h("div", on, [
          u("div", rn, [
            u("button", {
              type: "button",
              class: "tc-inline-flex tc-rounded-md tc-bg-green-2 tc-p-1.5 tc-text-success hover:tc-bg-green-100 focus:tc-outline-none focus:tc-ring-2 focus:tc-ring-green-600 focus:tc-ring-offset-2 focus:tc-ring-offset-green-50",
              onClick: e
            }, [
              s[0] || (s[0] = u("span", { class: "tc-sr-only" }, "Dismiss", -1)),
              $(z(Ci), {
                class: "tc-size-5",
                "aria-hidden": "true"
              })
            ])
          ])
        ])) : k("", !0)
      ])
    ], 2));
  }
}, cn = { class: "tc-relative" }, ln = ["for"], dn = { class: "tc-flex tc-rounded-md tc-shadow-sm tc-py-2" }, un = { class: "tc-relative tc-flex tc-flex-grow tc-items-stretch focus-within:tc-z-10" }, hn = ["id", "data-test", "type", "value"], mn = ["data-test"], fn = ["data-test"], Rd = {
  __name: "InputCopy",
  props: {
    value: {
      type: String,
      default: ""
    },
    hide: {
      type: Boolean,
      default: !1
    },
    dataTest: {
      type: String,
      required: !0
    },
    label: {
      type: String,
      default: null,
      required: !1
    },
    resultMessage: {
      type: String,
      default: "Copied"
    }
  },
  emits: ["copy"],
  setup(t, { emit: i }) {
    const a = i, e = Se({
      secretHidden: !0,
      copied: !1,
      timeoutObj: null
    }), n = nt(() => (e.copied && (e.timeoutObj = setTimeout(() => e.copied = !1, 800)), !!e.copied)), s = t;
    function r() {
      navigator.clipboard.writeText(s.value), a("copy"), e.copied = !0;
    }
    function c() {
      e.secretHidden = !e.secretHidden;
    }
    return (o, l) => (d(), h(Y, null, [
      u("div", cn, [
        t.label ? (d(), h("label", {
          key: 0,
          for: t.dataTest,
          class: "tc-block tc-text-base tc-font-medium tc-leading-6 tc-text-gray-900"
        }, S(t.label), 9, ln)) : k("", !0),
        u("div", dn, [
          u("div", un, [
            u("input", {
              id: t.dataTest,
              "data-test": t.dataTest + "-input",
              type: t.hide && e.secretHidden ? "password" : "text",
              value: t.value,
              class: "tc-block tc-w-full focus:tc-ring-tonik-purple tc-rounded-none tc-rounded-l-md tc-border-0 tc-text-gray-900 tc-ring-1 tc-ring-inset tc-ring-gray-300 placeholder:tc-text-gray-400 focus:tc-ring-2 focus:tc-ring-inset sm:tc-text-sm sm:tc-leading-6",
              name: "text",
              readonly: ""
            }, null, 8, hn)
          ]),
          u("button", {
            class: I([{ "tc-rounded-r-md": !t.hide }, "tc-relative -tc-ml-px tc-inline-flex tc-items-center tc-gap-x-1.5 tc-px-3 tc-py-2 tc-text-base tc-font-semibold tc-text-gray-900 tc-ring-1 tc-ring-inset tc-ring-tonik-purple hover:tc-bg-gray-50"]),
            "data-test": t.dataTest + "-copy-button",
            type: "button",
            onClick: r
          }, [
            $(z(hi), {
              class: "-tc-ml-0.5 tc-size-5 tc-text-tonik-purple",
              "aria-hidden": "true"
            })
          ], 10, mn),
          t.hide ? (d(), h("button", {
            key: 0,
            "data-test": t.dataTest + "-toggle-button",
            class: "tc-relative -tc-ml-px tc-inline-flex tc-items-center tc-gap-x-1.5 tc-rounded-r-md tc-px-3 tc-py-2 tc-text-sm tc-font-semibold tc-text-gray-900 tc-ring-1 tc-ring-inset tc-ring-tonik-purple hover:tc-bg-gray-50",
            type: "button",
            onClick: c
          }, [
            $(z(mi), {
              class: "-tc-ml-0.5 tc-size-5 tc-text-tonik-purple",
              "aria-hidden": "true"
            })
          ], 8, fn)) : k("", !0)
        ])
      ]),
      n.value ? (d(), j(fa, {
        key: 0,
        message: s.resultMessage,
        class: "tc-mt-2 tc-mb-2",
        type: "success"
      }, null, 8, ["message"])) : k("", !0)
    ], 64));
  }
}, pn = ["data-test"], vn = {
  key: 0,
  class: "tc-text-red-500"
}, gn = { class: "tc-relative tc-mt-2" }, yn = ["placeholder", "disabled", "maxlength", "readonly", "data-test"], bn = {
  key: 1,
  class: "block tc-mb-2"
}, xn = ["data-test"], wn = {
  key: 0,
  class: "tc-mt-2 tc-text-sm tc-text-red-600 dark:tc-text-red-400"
}, kn = ["data-test"], $n = {
  key: 1,
  class: "tc-mt-2 tc-text-sm tc-text-red-600 dark:tc-text-red-400"
}, Mn = ["data-test"], Td = {
  __name: "InputTextarea",
  props: /* @__PURE__ */ tt({
    label: { type: String, default: null },
    value: { type: String, default: null },
    placeholder: { type: String, default: null },
    maxLength: { type: Number, default: null },
    disabled: { type: Boolean, default: !1 },
    showError: { type: Boolean, default: !0 },
    readonly: { type: Boolean, default: !1 },
    v: { type: Object, default: () => null },
    dataTest: { type: String, required: !0 }
  }, {
    modelValue: { type: String, default: null, required: !1 },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ tt(["update:modelValue"], ["update:modelValue"]),
  setup(t, { emit: i }) {
    const a = ft(t, "modelValue"), e = i, n = () => {
      e("update:modelValue", a.value);
    };
    return rt(a, n), (s, r) => (d(), h("div", null, [
      t.label ? (d(), h("label", {
        key: 0,
        "data-test": t.dataTest + "-label",
        class: "tc-block tc-text-base tc-font-medium tc-text-gray-900",
        for: "input-textarea"
      }, [
        _(S(t.label) + " ", 1),
        t.v?.required ? (d(), h("span", vn, "*")) : k("", !0)
      ], 8, pn)) : k("", !0),
      u("div", gn, [
        J(u("textarea", {
          id: "input-textarea",
          "onUpdate:modelValue": r[0] || (r[0] = (c) => a.value = c),
          placeholder: t.placeholder,
          disabled: t.disabled,
          maxlength: t.maxLength,
          readonly: t.readonly,
          name: "comment",
          rows: "4",
          class: I(["tc-block tc-w-full tc-rounded-md tc-border-0 tc-p-3 tc-ring-1 tc-ring-inset tc-ring-gray-300 tc-text-base tc-leading-6 placeholder:tc-text-base placeholder:tc-font-medium focus:tc-ring-2 focus:tc-ring-inset focus:tc-ring-tonik-purple", {
            "tc-text-red-900 tc-ring-red-500 placeholder:tc-text-red-500 focus:tc-ring-2 focus:tc-ring-inset focus:tc-ring-red-500": t.v?.$invalid,
            disabled: t.disabled
          }]),
          "data-test": t.dataTest + "-textarea",
          onInput: n
        }, null, 42, yn), [
          [Tt, a.value]
        ]),
        t.v?.$invalid ? (d(), h("div", {
          key: 0,
          class: I(`tc-absolute tc-right-2 ${t.label ? "tc-top-9" : "tc-top-2"}`)
        }, [
          $(z(Yt), { class: "tc-size-5 tc-text-red-500" })
        ], 2)) : k("", !0)
      ]),
      t.showError && t.v?.$invalid ? (d(), h("span", bn, [
        (d(!0), h(Y, null, K(t.v?.$silentErrors, (c, o) => (d(), h("p", {
          key: o,
          class: "tc-mt-2 tc-text-sm tc-text-red-600 dark:tc-text-red-400"
        }, [
          u("span", {
            "data-test": t.dataTest + "-email-error" + c.$uid,
            class: "tc-font-medium"
          }, S(c.$message), 9, xn)
        ]))), 128)),
        t.v?.maxLength?.$invalid ? (d(), h("p", wn, [
          u("span", {
            "data-test": t.dataTest + "-maxLength-error",
            class: "tc-font-medium"
          }, S(t.v?.maxLength.$message), 9, kn)
        ])) : k("", !0),
        t.v?.minLength?.$invalid ? (d(), h("p", $n, [
          u("span", {
            "data-test": t.dataTest + "-minLength-error",
            class: "tc-font-medium"
          }, S(t.v?.minLength.$message), 9, Mn)
        ])) : k("", !0)
      ])) : k("", !0)
    ]));
  }
}, Re = (t, i) => {
  const a = t.__vccOpts || t;
  for (const [e, n] of i)
    a[e] = n;
  return a;
}, Sn = { class: "tc-relative" }, An = ["data-test", "for"], zn = {
  key: 0,
  class: "tc-text-red-500"
}, Cn = { class: "tc-relative tc-rounded-md tc-shadow-sm" }, Rn = { class: "tc-absolute tc-inset-y-0 tc-left-0 tc-flex tc-items-center" }, Tn = ["disabled", "data-test"], Vn = ["data-test"], Dn = ["id", "disabled", "placeholder", "data-test"], En = {
  key: 2,
  class: "block tc-mb-2"
}, jn = ["data-test"], In = {
  __name: "InputUrl",
  props: /* @__PURE__ */ tt({
    label: {
      type: String,
      default: null
    },
    placeholder: {
      type: String,
      default: "example.com"
    },
    v: {
      type: Object,
      default: () => null
    },
    dataTest: {
      type: String,
      required: !0
    },
    disabled: {
      type: Boolean,
      required: !1,
      default: !1
    },
    showError: {
      type: Boolean,
      default: !0
    }
  }, {
    modelValue: { type: String, required: !1, default: null },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ tt(["update:modelValue"], ["update:modelValue"]),
  setup(t, { emit: i }) {
    const a = B(""), e = B("https"), n = ft(t, "modelValue"), s = [
      "https",
      "http"
    ], r = i, c = nt(() => `${e.value}://${a.value}`), o = () => {
      n?.value && (e.value = n.value.startsWith("https") ? "https" : "http", a.value = n.value.replace(/^https?:\/\//, ""));
    };
    return o(), rt(n, () => {
      o();
    }), rt([e, a], () => {
      if (a.value.length === 0) {
        r("update:modelValue", null);
        return;
      }
      r("update:modelValue", c.value);
    }), (l, m) => (d(), h("div", Sn, [
      t.label ? (d(), h("label", {
        key: 0,
        "data-test": t.dataTest + "-label",
        for: t.dataTest,
        class: "tc-block tc-text-sm tc-font-medium tc-leading-6 tc-text-gray-900 tc-mb-2"
      }, [
        _(S(t.label) + " ", 1),
        t.v?.required ? (d(), h("span", zn, "*")) : k("", !0)
      ], 8, An)) : k("", !0),
      u("div", Cn, [
        u("div", Rn, [
          J(u("select", {
            "onUpdate:modelValue": m[0] || (m[0] = (f) => e.value = f),
            disabled: t.disabled,
            name: "type",
            autocomplete: "type",
            "data-test": t.dataTest + "-select-type",
            class: "tc-h-full tc-rounded-md tc-border-0 tc-bg-transparent tc-pl-3 tc-pr-12 tc-text-gray-500 focus:tc-outline-none focus:tc-ring-2 focus:tc-ring-inset focus:tc-ring-tonik-purple sm:tc-text-sm"
          }, [
            (d(), h(Y, null, K(s, (f, v) => u("option", {
              key: v,
              "data-test": t.dataTest + "-option-" + v
            }, S(f), 9, Vn)), 64))
          ], 8, Tn), [
            [ra, e.value]
          ])
        ]),
        J(u("input", {
          id: t.dataTest,
          "onUpdate:modelValue": m[1] || (m[1] = (f) => a.value = f),
          disabled: t.disabled,
          type: "text",
          name: "url",
          class: I(["input-offset tc-block tc-w-full tc-rounded-md tc-border-0 tc-py-1.5 tc-text-gray-900 tc-ring-1 tc-ring-inset tc-ring-gray-300 placeholder:tc-text-gray-400 sm:tc-text-sm sm:tc-leading-6", {
            "tc-text-red-900 tc-ring-red-300 placeholder:tc-text-red-300 focus:tc-ring-2 focus:tc-ring-inset focus:tc-ring-red-500": t.v?.$invalid,
            "tc-text-gray-900 tc-shadow-sm placeholder:tc-text-gray-400 focus:tc-ring-2 focus:tc-ring-inset focus:tc-ring-tonik-purple": !t.v?.$invalid,
            disabled: t.disabled
          }]),
          placeholder: t.placeholder,
          "data-test": t.dataTest + "-input"
        }, null, 10, Dn), [
          [Tt, a.value]
        ])
      ]),
      t.v?.$invalid ? (d(), h("div", {
        key: 1,
        class: I(`tc-absolute tc-right-2 ${t.label ? "tc-top-9" : "tc-top-2"}`)
      }, [
        $(z(Yt), { class: "tc-size-5 tc-text-red-500" })
      ], 2)) : k("", !0),
      t.showError && t.v?.$invalid ? (d(), h("span", En, [
        (d(!0), h(Y, null, K(t.v?.$silentErrors, (f, v) => (d(), h("p", {
          key: v,
          class: "tc-mt-2 tc-text-sm tc-text-red-600 dark:tc-text-red-400"
        }, [
          u("span", {
            "data-test": t.dataTest + "-url-error" + f.$uid,
            class: "tc-font-medium"
          }, S(f.$message), 9, jn)
        ]))), 128))
      ])) : k("", !0)
    ]));
  }
}, Vd = /* @__PURE__ */ Re(In, [["__scopeId", "data-v-6ff60168"]]), Bn = {
  key: 0,
  class: "tc-block tc-text-base tc-font-medium tc-leading-6 tc-text-gray-900",
  for: "price"
}, On = {
  key: 0,
  class: "tc-text-red-500"
}, Pn = { class: "tc-relative tc-rounded-md tc-shadow-sm" }, Yn = ["disabled", "max", "min", "placeholder", "step"], Ln = { class: "tc-pointer-events-none tc-absolute tc-inset-y-0 tc-right-0 tc-flex tc-items-center tc-pr-3" }, Hn = {
  id: "price-currency",
  class: "tc-text-gray-500 sm:tc-text-sm"
}, Wn = {
  key: 0,
  class: "tc-absolute tc-right-16 tc-top-2"
}, Un = {
  key: 1,
  class: "block tc-mb-2"
}, Nn = ["data-test"], Dd = {
  __name: "InputCurrency",
  props: /* @__PURE__ */ tt({
    currency: {
      type: String,
      default: "PHP"
    },
    label: {
      type: String,
      required: !1,
      default: null
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    placeholder: {
      type: String,
      required: !1,
      default: null
    },
    dataTest: {
      type: String,
      required: !0
    },
    v: {
      type: Object,
      default: () => {
      }
    },
    min: {
      type: Number,
      default: null
    },
    max: {
      type: Number,
      default: null
    },
    step: {
      type: Number,
      default: 0.01
    },
    showError: {
      type: Boolean,
      default: !0
    }
  }, {
    modelValue: { type: [Number, String], default: null, required: !1 },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ tt(["update:modelValue"], ["update:modelValue"]),
  setup(t, { emit: i }) {
    const a = ft(t, "modelValue"), e = t, n = i;
    return rt(a, () => {
      n("update:modelValue", a.value);
    }), (r, c) => (d(), h("div", null, [
      e.label ? (d(), h("label", Bn, [
        X(r.$slots, "label", {}, () => [
          _(S(t.label) + " ", 1),
          t.v?.required ? (d(), h("span", On, "*")) : k("", !0)
        ])
      ])) : k("", !0),
      u("div", Pn, [
        J(u("input", {
          id: "price",
          "onUpdate:modelValue": c[0] || (c[0] = (o) => a.value = o),
          disabled: t.disabled,
          max: t.max,
          min: t.min,
          placeholder: t.placeholder,
          step: t.step,
          "aria-describedby": "price-currency",
          class: I(["tc-block tc-w-full tc-rounded-md tc-border-0 tc-py-1.5 tc-pl-7 tc-pr-12 tc-text-gray-900 tc-ring-1 tc-ring-inset tc-ring-gray-300 placeholder:tc-text-gray-400 sm:tc-text-sm sm:tc-leading-6", {
            "tc-text-red-900 tc-ring-red-300 placeholder:tc-text-red-300 focus:tc-ring-2 focus:tc-ring-inset focus:tc-ring-red-500": t.v?.$invalid,
            "tc-text-gray-900 tc-shadow-sm placeholder:tc-text-gray-400 focus:tc-ring-2 focus:tc-ring-inset focus:tc-ring-tonik-purple": !t.v?.$invalid,
            disabled: t.disabled
          }]),
          name: "price",
          type: "number"
        }, null, 10, Yn), [
          [Tt, a.value]
        ]),
        u("div", Ln, [
          u("span", Hn, S(e.currency), 1)
        ]),
        t.v?.$invalid ? (d(), h("div", Wn, [
          $(z(Yt), { class: "tc-size-5 tc-text-red-500" })
        ])) : k("", !0)
      ]),
      t.showError && t.v?.$invalid ? (d(), h("span", Un, [
        (d(!0), h(Y, null, K(t.v?.$silentErrors, (o, l) => (d(), h("p", {
          key: l,
          class: "tc-mt-2 tc-text-sm tc-text-red-600 dark:tc-text-red-400"
        }, [
          u("span", {
            "data-test": t.dataTest + "-email-error" + o.$uid,
            class: "tc-font-medium"
          }, S(o.$message), 9, Nn)
        ]))), 128))
      ])) : k("", !0)
    ]));
  }
};
function $t(t, i) {
  const a = ca(t, i);
  if (!a)
    throw new Error(`Could not resolve ${t.description}`);
  return a;
}
const Fe = Object.fromEntries(
  Object.entries(/* @__PURE__ */ Object.assign({})).map(
    ([t, i]) => [t.match(/([\w-]*)\.js$/)?.[1], i]
  )
), Fn = { class: "tc-flex tc-justify-between tc-items-center tc-px-2 tc-py-1.5" }, qn = { class: "tc-flex-shrink-0" }, Xn = { class: "tc-inline-flex tc-rounded-full" }, Kn = {
  class: "tc-w-5 tc-h-5",
  fill: "none",
  stroke: "currentColor",
  viewBox: "0 0 24 24",
  xmlns: "http://www.w3.org/2000/svg"
}, Zn = ["d"], Gn = { class: "tc-px-1.5 tc-space-x-1.5 tc-flex tc-flex-1" }, Qn = { class: "tc-flex-1 tc-flex tc-rounded-md" }, Jn = ["textContent"], _n = { class: "tc-flex-1 tc-flex tc-rounded-md" }, to = ["textContent"], eo = { class: "tc-flex-shrink-0" }, ao = { class: "tc-inline-flex tc-rounded-full" }, io = {
  class: "tc-w-5 tc-h-5",
  fill: "none",
  stroke: "currentColor",
  viewBox: "0 0 24 24",
  xmlns: "http://www.w3.org/2000/svg"
}, so = ["d"], Gt = /* @__PURE__ */ Pt({
  __name: "Header",
  props: {
    panel: {},
    calendar: {}
  },
  setup(t) {
    return (i, a) => (d(), h("div", Fn, [
      u("div", qn, [
        J(u("span", Xn, [
          u("button", {
            type: "button",
            class: "tc-p-1.5 tc-rounded-full tc-bg-white tc-text-vtd-secondary-600 tc-transition-colors tc-border tc-border-transparent hover:tc-bg-vtd-secondary-100 hover:tc-text-vtd-secondary-900 focus:tc-bg-vtd-primary-50 focus:tc-text-vtd-secondary-900 focus:tc-border-vtd-primary-300 focus:tc-ring focus:tc-ring-vtd-primary-500 focus:tc-ring-opacity-10 focus:tc-outline-none dark:tc-bg-vtd-secondary-800 dark:tc-text-vtd-secondary-300 dark:hover:tc-bg-vtd-secondary-700 dark:hover:tc-text-vtd-secondary-300 dark:focus:tc-bg-vtd-secondary-600 dark:focus:tc-text-vtd-secondary-100 dark:focus:tc-border-vtd-primary-500 dark:focus:tc-ring-opacity-25 dark:focus:tc-bg-opacity-50",
            onClick: a[0] || (a[0] = (e) => t.panel.calendar ? t.calendar.onPrevious() : t.calendar.onPreviousYear())
          }, [
            (d(), h("svg", Kn, [
              u("path", {
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "stroke-width": "1.5",
                d: t.panel.calendar ? "M15 19l-7-7 7-7" : "M11 19l-7-7 7-7m8 14l-7-7 7-7"
              }, null, 8, Zn)
            ]))
          ])
        ], 512), [
          [mt, t.panel.calendar || t.panel.year]
        ])
      ]),
      u("div", Gn, [
        u("span", Qn, [
          u("button", {
            type: "button",
            class: "tc-px-3 tc-py-1.5 tc-block tc-w-full tc-leading-relaxed tc-rounded-md tc-bg-white tc-text-sm 2xl:tc-text-base tc-tracking-wide tc-text-vtd-secondary-600 tc-font-semibold sm:tc-font-medium tc-transition-colors tc-border tc-border-transparent hover:tc-bg-vtd-secondary-100 hover:tc-text-vtd-secondary-900 focus:tc-bg-vtd-primary-50 focus:tc-text-vtd-secondary-900 focus:tc-border-vtd-primary-300 focus:tc-ring focus:tc-ring-vtd-primary-500 focus:tc-ring-opacity-10 focus:tc-outline-none tc-uppercase dark:tc-bg-vtd-secondary-800 dark:tc-text-vtd-secondary-300 dark:hover:tc-bg-vtd-secondary-700 dark:hover:tc-text-vtd-secondary-300 dark:focus:tc-bg-vtd-secondary-600 dark:focus:tc-text-vtd-secondary-100 dark:focus:tc-border-vtd-primary-500 dark:focus:tc-ring-opacity-25 dark:focus:tc-bg-opacity-50",
            onClick: a[1] || (a[1] = (e) => t.calendar.openMonth()),
            textContent: S(t.calendar.month)
          }, null, 8, Jn)
        ]),
        u("span", _n, [
          u("button", {
            type: "button",
            class: "tc-px-3 tc-py-1.5 tc-block tc-w-full tc-leading-relaxed tc-rounded-md tc-bg-white tc-text-sm 2xl:tc-text-base tc-tracking-wide tc-text-vtd-secondary-600 tc-font-semibold sm:tc-font-medium tc-transition-colors tc-border tc-border-transparent hover:tc-bg-vtd-secondary-100 hover:tc-text-vtd-secondary-900 focus:tc-bg-vtd-primary-50 focus:tc-text-vtd-secondary-900 focus:tc-border-vtd-primary-300 focus:tc-ring focus:tc-ring-vtd-primary-500 focus:tc-ring-opacity-10 focus:tc-outline-none tc-uppercase dark:tc-bg-vtd-secondary-800 dark:tc-text-vtd-secondary-300 dark:hover:tc-bg-vtd-secondary-700 dark:hover:tc-text-vtd-secondary-300 dark:focus:tc-bg-vtd-secondary-600 dark:focus:tc-text-vtd-secondary-100 dark:focus:tc-border-vtd-primary-500 dark:focus:tc-ring-opacity-25 dark:focus:tc-bg-opacity-50",
            onClick: a[2] || (a[2] = (e) => t.calendar.openYear()),
            textContent: S(t.calendar.year)
          }, null, 8, to)
        ])
      ]),
      u("div", eo, [
        J(u("span", ao, [
          u("button", {
            type: "button",
            class: "tc-p-1.5 tc-rounded-full tc-bg-white tc-text-vtd-secondary-600 tc-transition-colors tc-border tc-border-transparent hover:tc-bg-vtd-secondary-100 hover:tc-text-vtd-secondary-900 focus:tc-bg-vtd-primary-50 focus:tc-text-vtd-secondary-900 focus:tc-border-vtd-primary-300 focus:tc-ring focus:tc-ring-vtd-primary-500 focus:tc-ring-opacity-10 focus:tc-outline-none dark:tc-bg-vtd-secondary-800 dark:tc-text-vtd-secondary-300 dark:hover:tc-bg-vtd-secondary-700 dark:hover:tc-text-vtd-secondary-300 dark:focus:tc-bg-vtd-secondary-600 dark:focus:tc-text-vtd-secondary-100 dark:focus:tc-border-vtd-primary-500 dark:focus:tc-ring-opacity-25 dark:focus:tc-bg-opacity-50",
            onClick: a[3] || (a[3] = (e) => t.panel.calendar ? t.calendar.onNext() : t.calendar.onNextYear())
          }, [
            (d(), h("svg", io, [
              u("path", {
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "stroke-width": "1.5",
                d: t.panel.calendar ? "M9 5l7 7-7 7" : "M13 5l7 7-7 7M5 5l7 7-7 7"
              }, null, 8, so)
            ]))
          ])
        ], 512), [
          [mt, t.panel.calendar || t.panel.year]
        ])
      ])
    ]));
  }
}), pa = /* @__PURE__ */ Symbol("isBetweenRange"), va = /* @__PURE__ */ Symbol(
  "betweenRangeClasses"
), ga = /* @__PURE__ */ Symbol("datepickerClasses"), ya = /* @__PURE__ */ Symbol("atMouseOver"), ba = /* @__PURE__ */ Symbol("setToToday"), xa = /* @__PURE__ */ Symbol("setToYesterday"), wa = /* @__PURE__ */ Symbol("setToLastDay"), ka = /* @__PURE__ */ Symbol("setToThisMonth"), $a = /* @__PURE__ */ Symbol("setToLastMonth"), Ma = /* @__PURE__ */ Symbol("setToCustomShortcut"), no = {
  key: 0,
  class: "tc-relative tc-w-full tc-border-t tc-border-b-0 sm:tc-border-t-0 sm:tc-border-b lg:tc-border-b-0 lg:tc-border-r tc-border-black/[.1] tc-order-last sm:tc-order-none dark:tc-border-vtd-secondary-700/[1] sm:tc-mt-1 lg:tc-mr-1 sm:tc-mb-1 lg:tc-mb-0 sm:tc-mx-1 lg:tc-mx-0 sm:tc-w-auto"
}, oo = {
  key: 0,
  class: "tc-grid tc-grid-cols-2 sm:tc-grid-cols-3 tc-gap-1 lg:tc-block tc-w-full tc-pr-5 sm:tc-pr-6 tc-mt-1.5 sm:tc-mt-0 sm:tc-mb-1.5 lg:tc-mb-0"
}, ro = ["onClick", "textContent"], co = {
  key: 1,
  class: "tc-grid tc-grid-cols-2 sm:tc-grid-cols-3 tc-gap-1 lg:tc-block tc-w-full tc-pr-5 sm:tc-pr-6 tc-mt-1.5 sm:tc-mt-0 sm:tc-mb-1.5 lg:tc-mb-0"
}, qe = /* @__PURE__ */ Pt({
  __name: "Shortcut",
  props: {
    shortcuts: { type: [Boolean, Function] },
    close: { type: Function },
    asRange: { type: Boolean },
    asSingle: { type: Boolean },
    i18n: {}
  },
  setup(t) {
    const i = t, a = $t(ba), e = $t(xa), n = $t(wa), s = $t(ka), r = $t($a), c = $t(Ma), o = nt(() => typeof i.shortcuts == "function" ? i.shortcuts() : !1);
    return (l, m) => i.asRange && i.asSingle || i.asRange && !i.asSingle ? (d(), h("div", no, [
      o.value ? (d(), h("ol", oo, [
        (d(!0), h(Y, null, K(o.value, (f, v) => (d(), h("li", { key: v }, [
          u("a", {
            href: "#",
            class: "tc-vtd-shortcuts tc-block tc-text-sm lg:tc-text-base tc-px-2 tc-py-2 sm:tc-leading-4 tc-whitespace-nowrap tc-font-medium tc-rounded tc-text-tonik-purple hover:tc-text-tonik-purple-dark tc-transition-colors hover:tc-bg-vtd-secondary-100 focus:tc-bg-vtd-secondary-100 focus:tc-text-tonik-purple dark:hover:tc-bg-vtd-secondary-700 dark:hover:tc-text-vtd-primary-300 dark:tc-text-vtd-primary-400 dark:focus:tc-bg-vtd-secondary-700 dark:focus:tc-text-vtd-primary-300",
            onClick: gt((M) => z(c)(f, t.close), ["prevent"]),
            textContent: S(f.label)
          }, null, 8, ro)
        ]))), 128))
      ])) : (d(), h("ol", co, [
        u("li", null, [
          u("a", {
            href: "#",
            class: "tc-vtd-shortcuts tc-block tc-text-sm lg:tc-text-base tc-px-2 tc-py-2 sm:tc-leading-4 tc-whitespace-nowrap tc-font-medium tc-rounded tc-tonik-purple hover:tc-text-tonik-purple-dark tc-transition-colors hover:tc-bg-vtd-secondary-100 focus:tc-bg-vtd-secondary-100 focus:tc-text-tonik-purple dark:hover:tc-bg-vtd-secondary-700 dark:hover:tc-text-vtd-primary-300 dark:tc-text-vtd-primary-400 dark:focus:tc-bg-vtd-secondary-700 dark:focus:tc-text-vtd-primary-300",
            onClick: m[0] || (m[0] = gt((f) => z(a)(t.close), ["prevent"]))
          }, S(i.i18n.today), 1)
        ]),
        u("li", null, [
          u("a", {
            href: "#",
            class: "tc-vtd-shortcuts tc-block tc-text-sm lg:tc-text-base tc-px-2 tc-py-2 sm:tc-leading-4 tc-whitespace-nowrap tc-font-medium tc-rounded tc-text-tonik-purple hover:tc-text-tonik-purple-dark tc-transition-colors hover:tc-bg-vtd-secondary-100 focus:tc-bg-vtd-secondary-100 focus:tc-text-tonik-purple dark:hover:tc-bg-vtd-secondary-700 dark:hover:tc-text-vtd-primary-300 dark:tc-text-vtd-primary-400 dark:focus:tc-bg-vtd-secondary-700 dark:focus:tc-text-vtd-primary-300",
            onClick: m[1] || (m[1] = gt((f) => z(e)(t.close), ["prevent"]))
          }, S(i.i18n.yesterday), 1)
        ]),
        u("li", null, [
          u("a", {
            href: "#",
            class: "tc-vtd-shortcuts tc-block tc-text-sm lg:tc-text-base tc-px-2 tc-py-2 sm:tc-leading-4 tc-whitespace-nowrap tc-font-medium tc-rounded tc-text-tonik-purple hover:tc-text-tonik-purple-dark tc-transition-colors hover:tc-bg-vtd-secondary-100 focus:tc-bg-vtd-secondary-100 focus:tc-text-tonik-purple dark:hover:tc-bg-vtd-secondary-700 dark:hover:tc-text-vtd-primary-300 dark:tc-text-vtd-primary-400 dark:focus:tc-bg-vtd-secondary-700 dark:focus:tc-text-vtd-primary-300",
            onClick: m[2] || (m[2] = gt((f) => z(n)(7, t.close), ["prevent"]))
          }, S(i.i18n.past(7)), 1)
        ]),
        u("li", null, [
          u("a", {
            href: "#",
            class: "tc-vtd-shortcuts tc-block tc-text-sm lg:tc-text-base tc-px-2 tc-py-2 sm:tc-leading-4 tc-whitespace-nowrap tc-font-medium tc-rounded tc-text-tonik-purple hover:tc-text-tonik-purple-dark tc-transition-colors hover:tc-bg-vtd-secondary-100 focus:tc-bg-vtd-secondary-100 focus:tc-text-tonik-purple dark:hover:tc-bg-vtd-secondary-700 dark:hover:tc-text-vtd-primary-300 dark:tc-text-vtd-primary-400 dark:focus:tc-bg-vtd-secondary-700 dark:focus:tc-text-vtd-primary-300",
            onClick: m[3] || (m[3] = gt((f) => z(n)(30, t.close), ["prevent"]))
          }, S(i.i18n.past(30)), 1)
        ]),
        u("li", null, [
          u("a", {
            href: "#",
            class: "tc-vtd-shortcuts tc-block tc-text-sm lg:tc-text-base tc-px-2 tc-py-2 sm:tc-leading-4 tc-whitespace-nowrap tc-font-medium tc-rounded tc-text-tonik-purple hover:tc-text-tonik-purple-dark tc-transition-colors hover:tc-bg-vtd-secondary-100 focus:tc-bg-vtd-secondary-100 focus:tc-text-tonik-purple dark:hover:tc-bg-vtd-secondary-700 dark:hover:tc-text-vtd-primary-300 dark:tc-text-vtd-primary-400 dark:focus:tc-bg-vtd-secondary-700 dark:focus:tc-text-vtd-primary-300",
            onClick: m[4] || (m[4] = gt((f) => z(s)(t.close), ["prevent"]))
          }, S(i.i18n.currentMonth), 1)
        ]),
        u("li", null, [
          u("a", {
            href: "#",
            class: "tc-vtd-shortcuts tc-block tc-text-sm lg:tc-text-base tc-px-2 tc-py-2 sm:tc-leading-4 tc-whitespace-nowrap tc-font-medium tc-rounded tc-text-tonik-purple hover:tc-text-tonik-purple-dark tc-transition-colors hover:tc-bg-vtd-secondary-100 focus:tc-bg-vtd-secondary-100 focus:tc-text-tonik-purple dark:hover:tc-bg-vtd-secondary-700 dark:hover:tc-text-vtd-primary-300 dark:tc-text-vtd-primary-400 dark:focus:tc-bg-vtd-secondary-700 dark:focus:tc-text-vtd-primary-300",
            onClick: m[5] || (m[5] = gt((f) => z(r)(t.close), ["prevent"]))
          }, S(i.i18n.pastMonth), 1)
        ])
      ]))
    ])) : k("", !0);
  }
}), lo = { class: "tc-grid tc-grid-cols-7 tc-gap-y-0.5 tc-my-1" }, uo = {
  key: 0,
  class: "tc-col-span-7 tc-border-b tc-relative dark:tc-border-vtd-secondary-600"
}, ho = { class: "tc-absolute tc--left-2 tc-top-1/2 tc--translate-y-2/4 tc-bg-white dark:tc-bg-vtd-secondary-800 tc-text-[8px] tc-pr-2 tc-text-vtd-secondary-400" }, mo = ["data-tooltip"], fo = ["disabled", "data-date", "onClick", "onMouseenter", "onFocusin", "textContent"], Qt = /* @__PURE__ */ Pt({
  __name: "Calendar",
  props: {
    calendar: {},
    weeks: {},
    weekNumber: { type: Boolean },
    asRange: { type: Boolean }
  },
  emits: ["updateDate"],
  setup(t, { emit: i }) {
    const a = i, e = $t(pa), n = $t(va), s = $t(ga), r = $t(ya);
    return (c, o) => (d(), h("div", lo, [
      $(li, {
        "enter-from-class": "tc-opacity-0",
        "enter-to-class": "tc-opacity-100",
        "enter-active-class": "tc-transition-opacity tc-ease-out tc-duration-300",
        "leave-active-class": "tc-transition-opacity tc-ease-in tc-duration-200",
        "leave-from-class": "tc-opacity-100",
        "leave-to-class": "tc-opacity-0"
      }, {
        default: P(() => [
          (d(!0), h(Y, null, K(t.calendar.date(), (l, m) => (d(), h(Y, { key: m }, [
            m % 7 === 0 && t.weekNumber ? (d(), h("div", uo, [
              u("span", ho, S(l.week()), 1)
            ])) : k("", !0),
            u("div", {
              class: I(["tc-relative", { "vtd-tooltip": t.asRange && l.duration() }]),
              "data-tooltip": `${l.duration()}`
            }, [
              $(ce, {
                "enter-from-class": "tc-opacity-0",
                "enter-to-class": "tc-opacity-100",
                "enter-active-class": "tc-transition-opacity tc-ease-out tc-duration-200",
                "leave-active-class": "tc-transition-opacity tc-ease-in tc-duration-150",
                "leave-from-class": "tc-opacity-100",
                "leave-to-class": "tc-opacity-0"
              }, {
                default: P(() => [
                  z(e)(l) || l.hovered() ? (d(), h("span", {
                    key: 0,
                    class: I(["tc-absolute tc-bg-light-blue-1 tc-bg-opacity-60 dark:tc-bg-vtd-secondary-700 dark:tc-bg-opacity-50", z(n)(l)])
                  }, null, 2)) : k("", !0)
                ]),
                _: 2
              }, 1024),
              u("button", {
                type: "button",
                class: I(["vtd-datepicker-date tc-relative tc-w-[2.7rem] tc-h-[2.7rem] lg:tc-w-10 lg:tc-h-10 tc-flex tc-justify-center tc-items-center tc-text-sm 2xl:tc-text-base", [
                  z(s)(l),
                  t.asRange ? "tc-transition-all" : "tc-transition-colors"
                ]]),
                disabled: l.disabled || l.inRange(),
                "data-date": l.toDate(),
                onClick: (f) => a("updateDate", l),
                onMouseenter: (f) => z(r)(l),
                onFocusin: (f) => z(r)(l),
                textContent: S(l.date())
              }, null, 42, fo)
            ], 10, mo)
          ], 64))), 128))
        ]),
        _: 1
      })
    ]));
  }
}), po = { class: "tc-flex tc-flex-wrap" }, vo = { class: "tc-flex tc-rounded-md tc-mt-1.5" }, go = ["onClick", "textContent"], Jt = /* @__PURE__ */ Pt({
  __name: "Year",
  props: {
    years: {}
  },
  emits: ["updateYear"],
  setup(t, { emit: i }) {
    const a = i;
    return (e, n) => (d(), h("div", po, [
      (d(!0), h(Y, null, K(t.years, (s, r) => (d(), h("div", {
        key: r,
        class: "tc-w-1/2 tc-px-0.5"
      }, [
        u("span", vo, [
          u("button", {
            type: "button",
            class: "tc-px-3 tc-py-2 tc-block tc-w-full tc-leading-6 tc-rounded-md tc-bg-white tc-text-sm 2xl:tc-text-base tc-tracking-wide tc-text-vtd-secondary-600 tc-font-medium tc-transition-colors tc-border tc-border-transparent hover:tc-bg-vtd-secondary-100 hover:tc-text-vtd-secondary-900 focus:tc-bg-vtd-primary-50 focus:tc-text-vtd-secondary-900 focus:tc-border-vtd-primary-300 focus:tc-ring focus:tc-ring-vtd-primary-500 focus:tc-ring-opacity-10 focus:tc-outline-none uppercase dark:tc-bg-vtd-secondary-800 dark:hover:tc-bg-vtd-secondary-700 dark:tc-text-vtd-secondary-300 dark:hover:tc-text-vtd-secondary-100 dark:focus:tc-bg-vtd-secondary-700",
            onClick: (c) => a("updateYear", s),
            textContent: S(s)
          }, null, 8, go)
        ])
      ]))), 128))
    ]));
  }
}), yo = { class: "tc-grid tc-grid-cols-7 tc-py-2 tc-mt-0.5" }, bo = ["textContent"], _t = /* @__PURE__ */ Pt({
  __name: "Week",
  props: {
    weeks: {}
  },
  setup(t) {
    return (i, a) => (d(), h("div", yo, [
      (d(!0), h(Y, null, K(t.weeks, (e, n) => (d(), h("div", {
        key: n,
        class: "tc-text-vtd-secondary-500 tc-text-sm 2xl:tc-text-base tc-tracking-wide tc-font-medium tc-text-center tc-cursor-default dark:tc-text-vtd-secondary-400"
      }, [
        u("span", {
          textContent: S(e)
        }, null, 8, bo)
      ]))), 128))
    ]));
  }
}), xo = { class: "tc-flex tc-flex-wrap tc-mt-1.5" }, wo = { class: "tc-flex tc-rounded-md tc-mt-1.5" }, ko = ["onClick", "textContent"], te = /* @__PURE__ */ Pt({
  __name: "Month",
  props: {
    months: {}
  },
  emits: ["updateMonth"],
  setup(t, { emit: i }) {
    const a = i;
    return (e, n) => (d(), h("div", xo, [
      (d(!0), h(Y, null, K(t.months, (s, r) => (d(), h("div", {
        key: r,
        class: "tc-w-1/2 tc-px-0.5"
      }, [
        u("span", wo, [
          u("button", {
            type: "button",
            class: "tc-px-3 tc-py-2 tc-block tc-w-full tc-leading-6 tc-rounded-md tc-bg-white tc-text-sm 2xl:tc-text-base tc-tracking-wide tc-text-vtd-secondary-600 tc-font-medium tc-transition-colors tc-border tc-border-transparent hover:tc-bg-vtd-secondary-100 hover:tc-text-vtd-secondary-900 focus:tc-bg-vtd-primary-50 focus:tc-text-vtd-secondary-900 focus:tc-border-vtd-primary-300 focus:tc-ring focus:tc-ring-vtd-primary-500 focus:tc-ring-opacity-10 focus:tc-outline-none tc-uppercase dark:tc-bg-vtd-secondary-800 dark:hover:tc-bg-vtd-secondary-700 dark:tc-text-vtd-secondary-300 dark:hover:tc-text-vtd-secondary-100 dark:focus:tc-bg-vtd-secondary-700",
            onClick: (c) => a("updateMonth", r),
            textContent: S(s)
          }, null, 8, ko)
        ])
      ]))), 128))
    ]));
  }
});
function $o() {
  const t = (l) => {
    const m = [], f = l.localeData().firstDayOfWeek();
    for (let v = 0; v <= l.date(0 - f).day(); v++)
      m.push(l.date(0).subtract(v, "day"));
    return m.sort((v, M) => v.date() - M.date());
  };
  return {
    usePreviousDate: t,
    useCurrentDate: (l) => Array.from(
      {
        length: l.daysInMonth()
      },
      (m, f) => l.date(f + 1)
    ),
    useNextDate: (l) => {
      const m = [];
      for (let f = 1; f <= 42 - (t(l).length + l.daysInMonth()); f++)
        m.push(l.date(f).month(l.month()).add(1, "month"));
      return m;
    },
    useDisableDate: (l, { disableDate: m }) => typeof m == "function" ? m(l.toDate()) : !1,
    useBetweenRange: (l, { previous: m, next: f }) => {
      const v = m.isAfter(f, "date") ? "(]" : "[)";
      return l.isBetween(m, f, "date", v) && !l.off;
    },
    useToValueFromString: (l, { formatter: m }) => l.format(m.date),
    useToFormattedValueFromString: (l, { formatter: m }) => l.format(m.preview),
    useToValueFromArray: ({ previous: l, next: m }, {
      formatter: f,
      separator: v
    }) => `${l.format(f.date)}${v}${m.format(
      f.date
    )}`,
    useToFormattedValueFromArray: ({ previous: l, next: m }, {
      formatter: f,
      separator: v
    }) => `${l.format(f.preview)}${v}${m.format(
      f.preview
    )}`
  };
}
function Mo() {
  return {
    useVisibleViewport: (i) => {
      if (i) {
        const { right: a } = i.getBoundingClientRect(), e = window.innerWidth || document.documentElement.clientWidth;
        return a > e;
      } else
        return null;
    }
  };
}
const So = {
  class: "tc-flex tc-items-center tc-gap-2",
  "data-timepicker": ""
}, Ao = { class: "relative" }, zo = { class: "tc-font-semibold" }, Co = {
  key: 0,
  class: "tc-absolute tc-z-50 tc-mt-1 tc-bg-white tc-border tc-text-tonik-purple tc-rounded-md tc-shadow-lg tc-max-h-52 tc-overflow-y-auto tc-w-20 tc-py-1"
}, Ro = ["onClick"], To = { class: "relative" }, Vo = { class: "tc-font-semibold" }, Do = {
  key: 0,
  class: "tc-absolute tc-z-50 tc-mt-1 tc-bg-white tc-border tc-text-tonik-purple tc-rounded-md tc-shadow-lg tc-max-h-52 tc-overflow-y-auto tc-w-20 tc-py-1"
}, Eo = ["onClick"], jo = { class: "tc-flex tc-gap-1 tc-ml-1" }, Xe = {
  __name: "TimePicker",
  props: {
    modelValue: { type: String, default: "00:00" }
    // 24h format
  },
  emits: ["update:modelValue"],
  setup(t, { emit: i }) {
    const a = t, e = i, n = B(0), s = B(0), r = B("AM"), c = B(null), o = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], l = Array.from({ length: 60 }, (U, H) => H);
    re(() => {
      const [U, H] = a.modelValue.split(":").map(Number);
      n.value = U, s.value = H, U === 0 || U < 12 ? r.value = "AM" : r.value = "PM";
    });
    const m = nt(() => n.value === 0 ? 12 : n.value > 12 ? n.value - 12 : n.value), f = nt(() => m.value.toString().padStart(2, "0")), v = nt(() => s.value.toString().padStart(2, "0"));
    rt([n, s], () => {
      e("update:modelValue", `${n.value.toString().padStart(2, "0")}:${v.value}`);
    });
    function M(U) {
      c.value = c.value === U ? null : U;
    }
    function C(U) {
      r.value === "AM" ? n.value = U === 12 ? 0 : U : n.value = U === 12 ? 12 : U + 12, c.value = null;
    }
    function V(U) {
      s.value = U, c.value = null;
    }
    function N(U) {
      r.value = U, U === "AM" ? n.value >= 12 && (n.value -= 12) : n.value < 12 && (n.value += 12);
    }
    const et = (U) => {
      U.target.closest("[data-timepicker]") || (c.value = null);
    };
    return re(() => {
      document.addEventListener("click", et);
    }), Ae(() => {
      document.removeEventListener("click", et);
    }), (U, H) => (d(), h("div", So, [
      u("div", Ao, [
        u("button", {
          class: "tc-flex tc-items-center tc-gap-1 tc-bg-white tc-text-tonik-purple tc-px-2 tc-py-1 tc-rounded-md tc-border tc-border-tonik-purple tc-w-14 justify-center",
          onClick: H[0] || (H[0] = (T) => M("hour"))
        }, [
          u("span", zo, S(f.value), 1),
          $(z(He), { class: "tc-w-4 tc-h-4" })
        ]),
        c.value === "hour" ? (d(), h("div", Co, [
          (d(), h(Y, null, K(o, (T) => u("div", {
            key: T,
            class: I(["tc-px-3 tc-py-1 tc-text-tonik-purple tc-cursor-pointer hover:tc-bg-tonik-purple-dark hover:tc-text-white tc-text-center", { "tc-bg-tonik-purple tc-text-white": T === m.value }]),
            onClick: (L) => C(T)
          }, S(T.toString().padStart(2, "0")), 11, Ro)), 64))
        ])) : k("", !0)
      ]),
      H[4] || (H[4] = u("span", { class: "tc-text-xl tc-text-tonik-purple" }, ":", -1)),
      u("div", To, [
        u("button", {
          class: "tc-flex tc-items-center tc-gap-1 tc-bg-white tc-text-tonik-purple tc-px-2 tc-py-1 tc-rounded-md tc-border tc-border-tonik-purple tc-w-14 justify-center",
          onClick: H[1] || (H[1] = (T) => M("minute"))
        }, [
          u("span", Vo, S(v.value), 1),
          $(z(He), { class: "tc-w-4 tc-h-4" })
        ]),
        c.value === "minute" ? (d(), h("div", Do, [
          (d(!0), h(Y, null, K(z(l), (T) => (d(), h("div", {
            key: T,
            class: I(["tc-px-3 tc-py-1 tc-text-tonik-purple tc-cursor-pointer hover:tc-bg-tonik-purple-dark hover:tc-text-white tc-text-center", { "tc-bg-tonik-purple tc-text-white": T === s.value }]),
            onClick: (L) => V(T)
          }, S(T.toString().padStart(2, "0")), 11, Eo))), 128))
        ])) : k("", !0)
      ]),
      u("div", jo, [
        u("button", {
          class: I(["tc-px-3 tc-py-1 tc-rounded-md tc-font-semibold", r.value === "AM" ? "tc-bg-tonik-purple tc-text-white" : "tc-bg-gray-100 tc-text-gray-600"]),
          onClick: H[2] || (H[2] = (T) => N("AM"))
        }, " AM ", 2),
        u("button", {
          class: I(["tc-px-3 tc-py-1 tc-rounded-md tc-font-semibold", r.value === "PM" ? "tc-bg-tonik-purple tc-text-white" : "tc-bg-gray-100 tc-text-gray-600"]),
          onClick: H[3] || (H[3] = (T) => N("PM"))
        }, " PM ", 2)
      ])
    ]));
  }
}, Io = ["disabled", "placeholder"], Bo = { class: "tc-absolute tc-inset-y-0 tc-right-0 tc-inline-flex tc-items-center tc-rounded-md tc-overflow-hidden" }, Oo = ["disabled"], Po = {
  class: "tc-w-5 tc-h-5",
  fill: "none",
  stroke: "currentColor",
  viewBox: "0 0 24 24",
  xmlns: "http://www.w3.org/2000/svg"
}, Yo = {
  key: 0,
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  "stroke-width": "1.5",
  d: "M6 18L18 6M6 6l12 12"
}, Lo = {
  key: 1,
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  "stroke-width": "1.5",
  d: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
}, Ho = { class: "tc-flex tc-flex-wrap lg:tc-flex-nowrap" }, Wo = { class: "tc-relative tc-flex tc-flex-wrap sm:tc-flex-nowrap tc-p-1 tc-w-full" }, Uo = {
  key: 0,
  class: "tc-hidden tc-h-full tc-absolute tc-inset-0 sm:tc-flex tc-justify-center tc-items-center"
}, No = { class: "tc-px-0.5 sm:tc-px-2" }, Fo = {
  key: 1,
  class: "tc-relative tc-w-full md:tc-w-1/2 lg:tc-w-80 tc-overflow-hidden tc-mt-3 sm:tc-mt-0 sm:tc-ml-2"
}, qo = { class: "tc-px-0.5 sm:tc-px-2" }, Xo = {
  key: 0,
  class: "tc-border-t tc-border-gray-200 tc-p-5"
}, Ko = { class: "tc-flex tc-gap-6 tc-justify-center" }, Zo = { class: "tc-flex tc-flex-col tc-gap-2" }, Go = { class: "tc-mt-3 tc-flex tc-justify-center" }, Qo = ["onClick"], Jo = { key: 1 }, _o = { class: "tc-mt-2 tc-mx-2 tc-py-1.5 tc-border-t tc-border-black/[.1] dark:tc-border-vtd-secondary-700/[1]" }, tr = { class: "tc-mt-1.5 sm:tc-flex sm:tc-flex-row-reverse" }, er = ["disabled", "onClick", "textContent"], ar = ["onClick", "textContent"], ir = {
  key: 2,
  class: "sm:tc-hidden"
}, sr = { class: "tc-mt-2 tc-mx-2 tc-py-1.5 tc-border-t tc-border-black/[.1] dark:tc-border-vtd-secondary-700/[1]" }, nr = { class: "tc-mt-1.5 sm:tc-flex sm:tc-flex-row-reverse" }, or = ["onClick", "textContent"], rr = {
  key: 1,
  class: "tc-flex"
}, cr = { class: "tc-bg-white tc-rounded-lg tc-shadow-sm tc-border tc-border-black/[.1] tc-px-3 tc-py-3 sm:tc-px-4 sm:tc-py-4 dark:tc-bg-vtd-secondary-800 dark:tc-border-vtd-secondary-700/[1]" }, lr = { class: "tc-flex tc-flex-wrap lg:tc-flex-nowrap" }, dr = { class: "tc-relative tc-flex tc-flex-wrap sm:tc-flex-nowrap tc-p-1 tc-w-full" }, ur = {
  key: 0,
  class: "tc-hidden tc-h-full tc-absolute tc-inset-0 sm:tc-flex tc-justify-center tc-items-center"
}, hr = { class: "tc-px-0.5 sm:tc-px-2" }, mr = {
  key: 1,
  class: "tc-relative tc-w-full md:tc-w-1/2 lg:tc-w-80 tc-overflow-hidden tc-mt-3 sm:tc-mt-0 sm:tc-ml-2"
}, fr = { class: "tc-px-0.5 sm:tc-px-2" }, pr = { key: 0 }, vr = { class: "tc-mt-2 tc-mx-2 tc-py-1.5 tc-border-t tc-border-black/[.1] dark:tc-border-vtd-secondary-700/[1]" }, gr = { class: "tc-mt-1.5 sm:tc-flex sm:tc-flex-row-reverse" }, yr = ["disabled", "textContent"], Sa = /* @__PURE__ */ Pt({
  __name: "VueTailwindDatePicker",
  props: {
    noInput: { type: Boolean },
    overlay: { type: Boolean },
    asSingle: { type: Boolean },
    useRange: { type: Boolean },
    placeholder: { default: "" },
    i18n: { default: "en" },
    inputClasses: { default: "" },
    disabled: { type: Boolean, default: !1 },
    disableInRange: { type: Boolean, default: !1 },
    disableDate: { type: [Boolean, Function], default: !1 },
    autoApply: { type: Boolean, default: !0 },
    shortcuts: { type: [Boolean, Function], default: !0 },
    separator: { default: " - " },
    formatter: { default: () => ({
      date: "YYYY-MM-DD HH:mm:ss",
      month: "MMM",
      preview: "MM/DD/YYYY"
    }) },
    startFrom: { default: () => /* @__PURE__ */ new Date() },
    weekdaysSize: { default: "short" },
    weekNumber: { type: Boolean, default: !1 },
    options: { default: () => ({
      shortcuts: {
        today: "Today",
        yesterday: "Yesterday",
        past: (t) => `Last ${t} Days`,
        currentMonth: "This Month",
        pastMonth: "Last Month"
      },
      footer: {
        apply: "Apply",
        cancel: "Cancel"
      }
    }) },
    time: { type: Boolean, default: !1 },
    teleport: { type: Boolean, default: !1 },
    modelValue: { default: () => [/* @__PURE__ */ new Date(), /* @__PURE__ */ new Date()] }
  },
  emits: ["update:modelValue", "selectMonth", "selectYear", "selectTime", "selectRightMonth", "selectRightYear", "clickPrev", "clickNext", "clickRightPrev", "clickRightNext"],
  setup(t, { expose: i, emit: a }) {
    const e = t, n = a, {
      useCurrentDate: s,
      useDisableDate: r,
      useBetweenRange: c,
      useNextDate: o,
      usePreviousDate: l,
      useToValueFromArray: m,
      useToFormattedValueFromArray: f,
      useToValueFromString: v,
      useToFormattedValueFromString: M
    } = $o(), { useVisibleViewport: C } = Mo();
    p.extend(Bi), p.extend(Oi), p.extend(Pi), p.extend(Yi), p.extend(Li), p.extend(Hi), p.extend(Wi), p.extend(ji), p.extend(Ii), p.tz.setDefault("Asia/Manila");
    const V = B(null), N = B(null), et = B(null), U = B(""), H = B(null), T = B(""), L = B(""), Z = nt(() => {
      if (e.time) {
        const b = e.modelValue;
        if (Array.isArray(b))
          return [
            b[0] ? p(b[0]).toDate() : null,
            b[1] ? p(b[1]).toDate() : null
          ];
      }
      return [null, null];
    }), it = B(
      Z.value[0] ? p(Z.value[0]).format("HH:mm") : ""
    ), kt = B(
      Z.value[1] ? p(Z.value[1]).format("HH:mm") : ""
    ), F = B([]), q = B([]), vt = B(null), je = B(null), D = Se({
      previous: {
        calendar: !0,
        month: !1,
        year: !1
      },
      next: {
        calendar: !0,
        month: !1,
        year: !1
      }
    }), w = B({
      previous: p(),
      next: p().add(1, "month"),
      year: {
        previous: p().year(),
        next: p().year()
      },
      weeks: e.weekdaysSize === "min" ? p.weekdaysMin() : p.weekdaysShort(),
      months: e.formatter.month === "MMM" ? p.monthsShort() : p.months()
    }), Vt = nt(() => w.value.weeks), Xt = nt(() => w.value.months), ot = nt(() => {
      const { previous: b, next: g, year: x } = z(w);
      return {
        previous: {
          date: () => l(b).concat(s(b)).concat(o(b)).map((y) => (Object.assign(y, {
            today: y.isToday(),
            active: b.month() === y.month(),
            off: b.month() !== y.month(),
            sunday: y.day() === 0,
            disabled: r(y, e),
            inRange: () => {
              if (e.asSingle && !e.useRange)
                return b.month() !== y.month();
            },
            hovered: () => st() && F.value.length > 1 ? (y.isBetween(
              F.value[0],
              F.value[1],
              "date",
              "()"
            ) || y.isBetween(
              F.value[1],
              F.value[0],
              "date",
              "(]"
            )) && b.month() === y.month() : !1,
            duration: () => !1
          }), y)),
          month: b && b.format(e.formatter.month),
          year: b && b.year(),
          years: () => Array.from(
            {
              length: 12
            },
            (y, A) => x.previous + A
          ),
          onPrevious: () => {
            w.value.previous = b.subtract(1, "month"), n("clickPrev", w.value.previous);
          },
          onNext: () => {
            w.value.previous = b.add(1, "month"), b.diff(g, "month") === -1 && (w.value.next = g.add(1, "month")), n("clickNext", w.value.previous);
          },
          onPreviousYear: () => {
            w.value.year.previous = w.value.year.previous - 12;
          },
          onNextYear: () => {
            w.value.year.previous = w.value.year.previous + 12;
          },
          openMonth: () => {
            D.previous.month = !D.previous.month, D.previous.year = !1, D.previous.calendar = !D.previous.month;
          },
          setMonth: (y) => {
            w.value.previous = b.month(y), D.previous.month = !D.previous.month, D.previous.year = !1, D.previous.calendar = !D.previous.month, n("selectMonth", w.value.previous), It(() => {
              (w.value.next.isSame(w.value.previous, "month") || w.value.next.isBefore(w.value.previous)) && (w.value.next = w.value.previous.add(1, "month")), w.value.year.next = w.value.next.year();
            });
          },
          openYear: () => {
            D.previous.year = !D.previous.year, D.previous.month = !1, D.previous.calendar = !D.previous.year;
          },
          setYear: (y) => {
            w.value.previous = b.year(y), D.previous.year = !D.previous.year, D.previous.calendar = !D.previous.year, n("selectYear", w.value.previous), It(() => {
              (w.value.next.isSame(w.value.previous, "month") || w.value.next.isBefore(w.value.previous)) && (w.value.next = w.value.previous.add(1, "month")), w.value.year.previous = w.value.previous.year(), w.value.year.next = w.value.next.year();
            });
          }
        },
        next: {
          date: () => l(g).concat(s(g)).concat(o(g)).map((y) => (Object.assign(y, {
            today: y.isToday(),
            active: g.month() === y.month(),
            off: g.month() !== y.month(),
            sunday: y.day() === 0,
            disabled: r(y, e),
            inRange: () => {
              if (e.asSingle && !e.useRange)
                return g.month() !== y.month();
            },
            hovered: () => F.value.length > 1 ? (y.isBetween(
              F.value[0],
              F.value[1],
              "date",
              "()"
            ) || y.isBetween(
              F.value[1],
              F.value[0],
              "date",
              "(]"
            )) && g.month() === y.month() : !1,
            duration: () => !1
          }), y)),
          month: g && g.format(e.formatter.month),
          year: g && g.year(),
          years: () => Array.from(
            {
              length: 12
            },
            (y, A) => x.next + A
          ),
          onPrevious: () => {
            w.value.next = g.subtract(1, "month"), g.diff(b, "month") === 1 && (w.value.previous = b.subtract(1, "month")), n("clickRightPrev", w.value.next);
          },
          onNext: () => {
            w.value.next = g.add(1, "month"), n("clickRightNext", w.value.next);
          },
          onPreviousYear: () => {
            w.value.year.next = w.value.year.next - 12;
          },
          onNextYear: () => {
            w.value.year.next = w.value.year.next + 12;
          },
          openMonth: () => {
            D.next.month = !D.next.month, D.next.year = !1, D.next.calendar = !D.next.month;
          },
          setMonth: (y) => {
            w.value.next = g.month(y), D.next.month = !D.next.month, D.next.year = !1, D.next.calendar = !D.next.month, n("selectRightMonth", w.value.next), It(() => {
              (w.value.previous.isSame(w.value.next, "month") || w.value.previous.isAfter(w.value.next)) && (w.value.previous = w.value.next.subtract(
                1,
                "month"
              )), w.value.year.previous = w.value.previous.year();
            });
          },
          openYear: () => {
            D.next.year = !D.next.year, D.next.month = !1, D.next.calendar = !D.next.year;
          },
          setYear: (y) => {
            w.value.next = g.year(y), D.next.year = !D.next.year, D.next.month = !1, D.next.calendar = !D.next.year, n("selectRightYear", w.value.next), It(() => {
              (w.value.previous.isSame(w.value.next, "month") || w.value.previous.isAfter(w.value.next)) && (w.value.previous = w.value.next.subtract(
                1,
                "month"
              )), w.value.year.previous = w.value.previous.year(), w.value.year.next = w.value.next.year();
            });
          }
        }
      };
    }), Ie = B(!1);
    setTimeout(() => {
      Ie.value = !0;
    }, 250);
    function Na() {
      return p().localeData().firstDayOfWeek();
    }
    function Fa(b) {
      const g = [...b], x = g.shift();
      return [...g, x];
    }
    function st() {
      return !e.useRange && !e.asSingle ? !0 : !e.useRange && e.asSingle ? !1 : e.useRange && !e.asSingle ? !0 : !!(e.useRange && e.asSingle);
    }
    function Kt() {
      vt.value = null, je.value = null, F.value = [], H.value = null;
    }
    function he() {
      if (T.value = "", Array.isArray(e.modelValue))
        n("update:modelValue", []);
      else if (typeof e.modelValue == "object") {
        const b = {}, [g, x] = Object.keys(e.modelValue);
        b[g] = "", b[x] = "", n("update:modelValue", b);
      } else
        n("update:modelValue", "");
      q.value = [], N.value && N.value.focus();
    }
    i({ clearPicker: he });
    function qa() {
      if (st()) {
        const [b, g] = T.value.split(e.separator), [x, y] = [
          p(b, e.formatter.date, !0),
          p(g, e.formatter.date, !0)
        ];
        if (x.isValid() && y.isValid())
          if (jt(x), jt(y), Array.isArray(e.modelValue))
            n("update:modelValue", [b, g]);
          else if (typeof e.modelValue == "object") {
            const A = {}, [R, O] = Object.keys(e.modelValue);
            A[R] = b, A[O] = g, n("update:modelValue", A);
          } else
            n(
              "update:modelValue",
              m(
                {
                  previous: x,
                  next: y
                },
                e
              )
            );
      } else {
        const b = p(T.value, e.formatter.date, !0);
        if (b.isValid())
          if (jt(b), Array.isArray(e.modelValue))
            n("update:modelValue", [T.value]);
          else if (typeof e.modelValue == "object") {
            const g = {}, [x] = Object.keys(e.modelValue);
            g[x] = T.value, n("update:modelValue", g);
          } else
            n("update:modelValue", T.value);
      }
    }
    function Xa(b) {
      let g = null, x = null;
      const [y, A] = T.value.split(e.separator);
      if (y && (g = p(y, e.formatter.date, !0)), A ? x = p(A, e.formatter.date, !0) : y && !e.asSingle && (x = g), g && it.value) {
        const [R, O] = it.value.split(":").map(Number);
        g = g.hour(R).minute(O).second(0);
      }
      if (x && kt.value) {
        const [R, O] = kt.value.split(":").map(Number);
        x = x.hour(R).minute(O).second(0);
      }
      if (g && x) {
        const R = g.format(e.formatter.date), O = x.format(e.formatter.date);
        n("update:modelValue", [R, O]), T.value = `${R}${e.separator}${O}`, b && b();
      } else if (g && e.asSingle) {
        const R = g.format(e.formatter.date);
        n("update:modelValue", [R]), b && b();
      }
    }
    function Be(b, g) {
      g === "from" ? it.value = b : g === "to" && (kt.value = b);
    }
    function jt(b, g) {
      if (st())
        if (vt.value)
          if (je.value = b, e.autoApply) {
            b.isBefore(vt.value) ? T.value = m(
              {
                previous: b,
                next: vt.value
              },
              e
            ) : T.value = m(
              {
                previous: vt.value,
                next: b
              },
              e
            );
            const [x, y] = T.value.split(e.separator);
            if (Array.isArray(e.modelValue))
              n("update:modelValue", [
                p(x, e.formatter.date, !0).format(e.formatter.date),
                p(y, e.formatter.date, !0).format(e.formatter.date)
              ]);
            else if (typeof e.modelValue == "object") {
              const A = {}, [R, O] = Object.keys(e.modelValue);
              A[R] = x, A[O] = y, n("update:modelValue", A);
            } else
              n(
                "update:modelValue",
                m(
                  {
                    previous: p(x, e.formatter.date, !0),
                    next: p(y, e.formatter.date, !0)
                  },
                  e
                )
              );
            g && g(), q.value = [], p(x, e.formatter.date, !0).isSame(
              p(y, e.formatter.date, !0),
              "month"
            ) || (w.value.previous = p(x, e.formatter.date, !0), w.value.next = p(y, e.formatter.date, !0)), Kt();
          } else {
            vt.value.isAfter(b, "month") ? q.value = [b, vt.value] : q.value = [vt.value, b];
            const [x, y] = q.value;
            x.isSame(y, "month") || (w.value.previous = x, w.value.next = y), Kt();
          }
        else
          q.value = [], vt.value = b, H.value = b, F.value.push(b), q.value.push(b), w.value.previous = b, w.value.next.isSame(b, "month") && (w.value.previous = w.value.next, w.value.next = b.add(1, "month"));
      else if (e.autoApply) {
        if (T.value = v(b, e), Array.isArray(e.modelValue))
          n("update:modelValue", [T.value]);
        else if (typeof e.modelValue == "object") {
          const x = {}, [y] = Object.keys(e.modelValue);
          x[y] = T.value, n("update:modelValue", x);
        } else
          n("update:modelValue", T.value);
        g && g(), q.value = [], Kt();
      } else
        q.value = [b], Kt();
    }
    function Oe(b) {
      if (q.value.length < 1)
        return !1;
      let g;
      if (st()) {
        const [x, y] = q.value;
        y.isBefore(x) ? g = m(
          {
            previous: y,
            next: x
          },
          e
        ) : g = m(
          {
            previous: x,
            next: y
          },
          e
        );
      } else {
        const [x] = q.value;
        g = x;
      }
      if (st()) {
        const [x, y] = g.split(e.separator);
        if (Array.isArray(e.modelValue))
          n("update:modelValue", [
            p(x, e.formatter.date, !0).format(e.formatter.date),
            p(y, e.formatter.date, !0).format(e.formatter.date)
          ]);
        else if (typeof e.modelValue == "object") {
          const A = {}, [R, O] = Object.keys(e.modelValue);
          A[R] = x, A[O] = y, n("update:modelValue", A);
        } else
          n(
            "update:modelValue",
            m(
              {
                previous: p(x, e.formatter.date, !0),
                next: p(y, e.formatter.date, !0)
              },
              e
            )
          );
        T.value = g;
      } else if (T.value = g.format(e.formatter.date), Array.isArray(e.modelValue))
        n("update:modelValue", [T.value]);
      else if (typeof e.modelValue == "object") {
        const x = {}, [y] = Object.keys(e.modelValue);
        x[y] = T.value, n("update:modelValue", x);
      } else
        n("update:modelValue", T.value);
      b && b();
    }
    function Ka(b) {
      if (!st())
        return !1;
      if (vt.value)
        F.value = [vt.value, b];
      else
        return F.value = [], !1;
    }
    function Za(b) {
      if (vt.value && e.autoApply)
        return !1;
      let g, x;
      if (F.value.length > 1) {
        const [y, A] = F.value;
        g = p(y, e.formatter.date, !0), x = p(A, e.formatter.date, !0);
      } else if (Array.isArray(e.modelValue))
        if (e.autoApply) {
          const [y, A] = e.modelValue;
          g = y && p(y, e.formatter.date, !0), x = A && p(A, e.formatter.date, !0);
        } else {
          const [y, A] = q.value;
          g = p(y, e.formatter.date, !0), x = p(A, e.formatter.date, !0);
        }
      else if (typeof e.modelValue == "object")
        if (e.autoApply) {
          if (e.modelValue) {
            const [y, A] = Object.values(e.modelValue);
            g = y && p(y, e.formatter.date, !0), x = A && p(A, e.formatter.date, !0);
          }
        } else {
          const [y, A] = q.value;
          g = p(y, e.formatter.date, !0), x = p(A, e.formatter.date, !0);
        }
      else if (e.autoApply) {
        const [y, A] = e.modelValue ? e.modelValue.split(e.separator) : [null, null];
        g = y && p(y, e.formatter.date, !0), x = A && p(A, e.formatter.date, !0);
      } else {
        const [y, A] = q.value;
        g = p(y, e.formatter.date, !0), x = p(A, e.formatter.date, !0);
      }
      return g && x ? c(b, {
        previous: g,
        next: x
      }) : !1;
    }
    function Ga(b) {
      const { today: g, active: x, off: y, disabled: A } = b;
      let R, O, ht;
      if (st())
        if (Array.isArray(e.modelValue))
          if (H.value) {
            const [W, at] = F.value;
            O = W && p(W, e.formatter.date, !0), ht = at && p(at, e.formatter.date, !0);
          } else if (e.autoApply) {
            const [W, at] = e.modelValue;
            O = W && p(W, e.formatter.date, !0), ht = at && p(at, e.formatter.date, !0);
          } else {
            const [W, at] = q.value;
            O = W && p(W, e.formatter.date, !0), ht = at && p(at, e.formatter.date, !0);
          }
        else if (typeof e.modelValue == "object")
          if (H.value) {
            const [W, at] = F.value;
            O = W && p(W, e.formatter.date, !0), ht = at && p(at, e.formatter.date, !0);
          } else if (e.autoApply) {
            const [W, at] = e.modelValue ? Object.values(e.modelValue) : [null, null];
            O = W && p(W, e.formatter.date, !0), ht = at && p(at, e.formatter.date, !0);
          } else {
            const [W, at] = q.value;
            O = W && p(W, e.formatter.date, !0), ht = at && p(at, e.formatter.date, !0);
          }
        else if (H.value) {
          const [W, at] = F.value;
          O = W && p(W, e.formatter.date, !0), ht = at && p(at, e.formatter.date, !0);
        } else if (e.autoApply) {
          const [W, at] = e.modelValue ? e.modelValue.split(e.separator) : [null, null];
          O = W && p(W, e.formatter.date, !0), ht = at && p(at, e.formatter.date, !0);
        } else {
          const [W, at] = q.value;
          O = W && p(W, e.formatter.date, !0), ht = at && p(at, e.formatter.date, !0);
        }
      else if (Array.isArray(e.modelValue))
        if (e.autoApply) {
          if (e.modelValue.length > 0) {
            const [W] = e.modelValue;
            O = p(W, e.formatter.date, !0);
          }
        } else {
          const [W] = q.value;
          O = W && p(W, e.formatter.date, !0);
        }
      else if (typeof e.modelValue == "object")
        if (e.autoApply) {
          if (e.modelValue) {
            const [W] = Object.values(e.modelValue);
            O = p(W, e.formatter.date, !0);
          }
        } else {
          const [W] = q.value;
          O = W && p(W, e.formatter.date, !0);
        }
      else if (e.autoApply) {
        if (e.modelValue) {
          const [W] = e.modelValue.split(e.separator);
          O = p(W, e.formatter.date, !0);
        }
      } else {
        const [W] = q.value;
        O = W && p(W, e.formatter.date, !0);
      }
      return x && (A ? R = "tc-text-vtd-secondary-300 tc-font-normal disabled:tc-text-vtd-secondary-200 disabled:tc-cursor-not-allowed tc-rounded-full" : g ? R = "tc-text-vtd-primary-500 tc-font-semibold dark:tc-text-vtd-primary-400 tc-rounded-full focus:tc-bg-vtd-primary-50 focus:tc-text-vtd-secondary-900 focus:tc-border-vtd-primary-300 focus:tc-ring focus:tc-ring-vtd-primary-500 focus:tc-ring-opacity-10 focus:tc-outline-none dark:tc-bg-vtd-secondary-800 dark:tc-text-vtd-secondary-300 dark:hover:tc-bg-vtd-secondary-700 dark:hover:tc-text-vtd-secondary-300 dark:focus:tc-bg-vtd-secondary-600 dark:focus:tc-text-vtd-secondary-100 dark:focus:tc-border-vtd-primary-500 dark:focus:tc-ring-opacity-25 dark:focus:tc-bg-opacity-50" : b.isBetween(O, ht, "date", "()") ? R = "tc-text-vtd-secondary-700 tc-font-medium dark:tc-text-vtd-secondary-100 tc-rounded-full" : R = "tc-text-vtd-secondary-600 tc-font-medium dark:tc-text-vtd-secondary-200 tc-rounded-full"), y && (A ? R = "tc-text-vtd-secondary-300 tc-font-light disabled:tc-cursor-not-allowed" : R = "tc-text-vtd-secondary-400 tc-font-light disabled:tc-cursor-not-allowed"), A || (O && ht && !y ? (b.isSame(O, "date") && (R = ht.isAfter(O, "date") ? "tc-bg-tonik-purple tc-text-white tc-font-bold tc-rounded-l-full disabled:tc-cursor-not-allowed" : "tc-bg-tonik-purple tc-text-white tc-font-bold tc-rounded-r-full disabled:tc-cursor-not-allowed", O.isSame(ht, "date") && (R = "tc-bg-tonik-purple tc-text-white tc-font-bold tc-rounded-full disabled:tc-cursor-not-allowed")), b.isSame(ht, "date") && (R = ht.isAfter(O, "date") ? "tc-bg-tonik-purple tc-text-white tc-font-bold tc-rounded-r-full disabled:tc-cursor-not-allowed" : "tc-bg-tonik-purple tc-text-white tc-font-bold tc-rounded-l-full disabled:tc-cursor-not-allowed", O.isSame(ht, "date") && (R = "tc-bg-tonik-purple tc-text-white tc-font-bold tc-rounded-full disabled:tc-cursor-not-allowed"))) : O && b.isSame(O, "date") && !y && (R = "tc-bg-tonik-purple tc-text-white tc-font-bold tc-rounded-full disabled:tc-cursor-not-allowed")), R;
    }
    function Qa(b) {
      let g, x, y;
      if (g = "", !st())
        return g;
      if (Array.isArray(e.modelValue))
        if (F.value.length > 1) {
          const [A, R] = F.value;
          x = A && p(A, e.formatter.date, !0), y = R && p(R, e.formatter.date, !0);
        } else if (e.autoApply) {
          const [A, R] = e.modelValue;
          x = A && p(A, e.formatter.date, !0), y = R && p(R, e.formatter.date, !0);
        } else {
          const [A, R] = q.value;
          x = A && p(A, e.formatter.date, !0), y = R && p(R, e.formatter.date, !0);
        }
      else if (typeof e.modelValue == "object")
        if (F.value.length > 1) {
          const [A, R] = F.value;
          x = A && p(A, e.formatter.date, !0), y = R && p(R, e.formatter.date, !0);
        } else if (e.autoApply) {
          if (e.modelValue) {
            const [A, R] = Object.values(e.modelValue);
            x = A && p(A, e.formatter.date, !0), y = R && p(R, e.formatter.date, !0);
          }
        } else {
          const [A, R] = q.value;
          x = A && p(A, e.formatter.date, !0), y = R && p(R, e.formatter.date, !0);
        }
      else if (F.value.length > 1) {
        const [A, R] = F.value;
        x = A && p(A, e.formatter.date, !0), y = R && p(R, e.formatter.date, !0);
      } else if (e.autoApply) {
        const [A, R] = e.modelValue ? e.modelValue.split(e.separator) : [null, null];
        x = A && p(A, e.formatter.date, !0), y = R && p(R, e.formatter.date, !0);
      } else {
        const [A, R] = q.value;
        x = A && p(A, e.formatter.date, !0), y = R && p(R, e.formatter.date, !0);
      }
      return x && y && (b.isSame(x, "date") ? (y.isBefore(x) && (g += " tc-rounded-r-full tc-inset-0"), x.isBefore(y) && (g += " tc-rounded-l-full tc-inset-0")) : b.isSame(y, "date") ? (y.isBefore(x) && (g += " tc-rounded-l-full tc-inset-0"), x.isBefore(y) && (g += " tc-rounded-r-full tc-inset-0")) : g += " tc-inset-0"), g;
    }
    function Ja(b, g) {
      w.value.previous = p(b, e.formatter.date, !0), w.value.next = p(g, e.formatter.date, !0), (p.duration(w.value.next.diff(w.value.previous)).get("months") === 2 || p.duration(w.value.next.diff(w.value.previous)).get("months") === 1 && p.duration(w.value.next.diff(w.value.previous)).get("days") === 7) && (w.value.next = w.value.next.subtract(1, "month")), (w.value.next.isSame(w.value.previous, "month") || w.value.next.isBefore(w.value.previous)) && (w.value.next = w.value.previous.add(1, "month"));
    }
    function Lt(b, g) {
      if (st())
        if (e.autoApply) {
          if (Array.isArray(e.modelValue))
            n("update:modelValue", [b, g]);
          else if (typeof e.modelValue == "object") {
            const x = {}, [y, A] = Object.keys(e.modelValue);
            x[y] = b, x[A] = g, n("update:modelValue", x);
          } else
            n(
              "update:modelValue",
              m(
                {
                  previous: p(b, e.formatter.date, !0),
                  next: p(g, e.formatter.date, !0)
                },
                e
              )
            );
          T.value = `${b}${e.separator}${g}`;
        } else
          q.value = [
            p(b, e.formatter.date, !0),
            p(g, e.formatter.date, !0)
          ];
      else if (e.autoApply) {
        if (Array.isArray(e.modelValue))
          n("update:modelValue", [b]);
        else if (typeof e.modelValue == "object") {
          const x = {}, [y] = Object.keys(e.modelValue);
          x[y] = b, n("update:modelValue", x);
        } else
          n("update:modelValue", b);
        T.value = b;
      } else
        q.value = [
          p(b, e.formatter.date, !0),
          p(g, e.formatter.date, !0)
        ];
      Ja(b, g);
    }
    function _a(b) {
      const g = p().format(e.formatter.date), x = p().format(e.formatter.date);
      Lt(g, x), b && b();
    }
    function ti(b) {
      const g = p().subtract(1, "day").format(e.formatter.date), x = p().subtract(1, "day").format(e.formatter.date);
      Lt(g, x), b && b();
    }
    function ei(b, g) {
      const x = p().subtract(b - 1, "day").format(e.formatter.date), y = p().format(e.formatter.date);
      Lt(x, y), g && g();
    }
    function ai(b) {
      const g = p().date(1).format(e.formatter.date), x = p().date(p().daysInMonth()).format(e.formatter.date);
      Lt(g, x), b && b();
    }
    function ii(b) {
      const g = p().date(1).subtract(1, "month").format(e.formatter.date), x = p().date(0).format(e.formatter.date);
      Lt(g, x), b && b();
    }
    function si(b, g) {
      const [x, y] = b.atClick(), A = p(x).format(e.formatter.date), R = p(y).format(e.formatter.date);
      Lt(A, R), g && g();
    }
    rt(
      () => q.value,
      (b) => {
        b.length > 0 && (D.previous.calendar = !0, D.previous.month = !1, D.previous.year = !1, D.next.calendar = !0, D.next.month = !1, D.next.year = !1);
      }
    ), Le(() => {
      e.placeholder ? U.value = e.placeholder : st() ? U.value = `${e.formatter.date}${e.separator}${e.formatter.date}` : U.value = e.formatter.date;
    }), p.locale(e.i18n), rt(() => e.i18n, () => p.locale(e.i18n)), Le(() => {
      const b = e.i18n, g = e.modelValue;
      It(async () => {
        if (b in Fe) {
          const R = await Fe[b]();
          p.locale(R, void 0, !0), p.locale(b);
        }
        let x, y;
        if (st()) {
          if (Array.isArray(g)) {
            if (g.length > 0) {
              const [R, O] = g;
              x = p(R, e.formatter.date, !0), y = p(O, e.formatter.date, !0);
            }
          } else if (typeof g == "object") {
            if (!di(g))
              try {
                Object.keys(g);
              } catch {
                console.warn(
                  "[Vue Tailwind Datepicker]: It looks like you want to use Object as the argument %cv-model",
                  "font-style: italic; color: #42b883;",
                  ", but you pass it undefined or null."
                ), console.warn(
                  "[Vue Tailwind Datepicker]: We has replace with %c{ startDate: '', endDate: '' }",
                  "font-style: italic; color: #42b883;",
                  ", but you can replace manually."
                ), n("update:modelValue", {
                  startDate: "",
                  endDate: ""
                });
              }
            if (g) {
              const [R, O] = Object.values(g);
              x = R && p(R, e.formatter.date, !0), y = O && p(O, e.formatter.date, !0);
            }
          } else if (g) {
            const [R, O] = g.split(e.separator);
            x = p(R, e.formatter.date, !0), y = p(O, e.formatter.date, !0);
          }
          x && y ? (T.value = m(
            {
              previous: x,
              next: y
            },
            e
          ), L.value = f(
            {
              previous: x,
              next: y
            },
            e
          ), y.isBefore(x, "month") ? (w.value.previous = y, w.value.next = x, w.value.year.previous = y.year(), w.value.year.next = x.year()) : y.isSame(x, "month") ? (w.value.previous = x, w.value.next = y.add(1, "month"), w.value.year.previous = x.year(), w.value.year.next = x.add(1, "year").year()) : (w.value.previous = x, w.value.next = y, w.value.year.previous = x.year(), w.value.year.next = y.year()), e.autoApply || (q.value = [x, y])) : (w.value.previous = p(e.startFrom), w.value.next = p(e.startFrom).add(1, "month"), w.value.year.previous = w.value.previous.year(), w.value.year.next = w.value.next.year());
        } else {
          if (Array.isArray(g)) {
            if (g.length > 0) {
              const [R] = g;
              x = p(R, e.formatter.date, !0);
            }
          } else if (typeof g == "object") {
            if (g) {
              const [R] = Object.values(g);
              x = p(R, e.formatter.date, !0);
            }
          } else if (g.length) {
            const [R] = g.split(e.separator);
            x = p(R, e.formatter.date, !0);
          }
          x && x.isValid() ? (T.value = v(x, e), L.value = M(x, e), w.value.previous = x, w.value.next = x.add(1, "month"), w.value.year.previous = x.year(), w.value.year.next = x.add(1, "year").year(), e.autoApply || (q.value = [x])) : (w.value.previous = p(e.startFrom), w.value.next = p(e.startFrom).add(1, "month"), w.value.year.previous = w.value.previous.year(), w.value.year.next = w.value.next.year());
        }
        const A = e.weekdaysSize === "min" ? p.weekdaysMin() : p.weekdaysShort();
        w.value.weeks = Na() ? Fa(A) : A, w.value.months = e.formatter.month === "MMM" ? p.monthsShort() : p.months();
      });
    });
    const Pe = B(null);
    function Ye() {
      e.teleport && N.value && (Pe.value = N.value.getBoundingClientRect());
    }
    const ni = nt(() => {
      if (!e.teleport) return;
      const b = Pe.value;
      return {
        position: "fixed",
        top: b ? `${b.bottom + 10}px` : "0",
        left: b ? `${b.left}px` : "0",
        minWidth: b ? `${b.width}px` : "auto",
        zIndex: 99999
      };
    });
    function oi(b) {
      return b && et.value === null && (et.value = C(V.value)), b && et.value ? "place-right" : "place-left";
    }
    function ri(b) {
      return b && et.value === null && (et.value = C(V.value)), et.value ? "left-auto right-0" : "left-0 right-auto";
    }
    return xt(pa, Za), xt(va, Qa), xt(ga, Ga), xt(ya, Ka), xt(ba, _a), xt(xa, ti), xt(wa, ei), xt(ka, ai), xt($a, ii), xt(Ma, si), (b, g) => e.noInput ? Ie.value ? (d(), h("div", rr, [
      u("div", cr, [
        u("div", lr, [
          e.shortcuts ? (d(), j(qe, {
            key: 0,
            shortcuts: e.shortcuts,
            "as-range": st(),
            "as-single": e.asSingle,
            i18n: e.options.shortcuts
          }, null, 8, ["shortcuts", "as-range", "as-single", "i18n"])) : k("", !0),
          u("div", dr, [
            st() && !e.asSingle ? (d(), h("div", ur, [...g[13] || (g[13] = [
              u("div", { class: "tc-h-full tc-border-r tc-border-black/[.1] dark:tc-border-vtd-secondary-700/[1]" }, null, -1)
            ])])) : k("", !0),
            u("div", {
              class: I(["tc-relative tc-w-full lg:tc-w-80", {
                "tc-mb-3 sm:tc-mb-0 sm:tc-mr-2 md:tc-w-1/2": st() && !e.asSingle
              }])
            }, [
              $(Gt, {
                panel: D.previous,
                calendar: ot.value.previous
              }, null, 8, ["panel", "calendar"]),
              u("div", hr, [
                J($(te, {
                  months: Xt.value,
                  onUpdateMonth: ot.value.previous.setMonth
                }, null, 8, ["months", "onUpdateMonth"]), [
                  [mt, D.previous.month]
                ]),
                J($(Jt, {
                  years: ot.value.previous.years(),
                  onUpdateYear: ot.value.previous.setYear
                }, null, 8, ["years", "onUpdateYear"]), [
                  [mt, D.previous.year]
                ]),
                J(u("div", null, [
                  $(_t, { weeks: Vt.value }, null, 8, ["weeks"]),
                  $(Qt, {
                    calendar: ot.value.previous,
                    weeks: Vt.value,
                    "as-range": st(),
                    "week-number": t.weekNumber,
                    onUpdateDate: g[7] || (g[7] = (x) => jt(x))
                  }, null, 8, ["calendar", "weeks", "as-range", "week-number"])
                ], 512), [
                  [mt, D.previous.calendar]
                ])
              ])
            ], 2),
            st() && !e.asSingle ? (d(), h("div", mr, [
              $(Gt, {
                "as-prev-or-next": "",
                panel: D.next,
                calendar: ot.value.next
              }, null, 8, ["panel", "calendar"]),
              u("div", fr, [
                J($(te, {
                  months: Xt.value,
                  onUpdateMonth: ot.value.next.setMonth
                }, null, 8, ["months", "onUpdateMonth"]), [
                  [mt, D.next.month]
                ]),
                J($(Jt, {
                  "as-prev-or-next": "",
                  years: ot.value.next.years(),
                  onUpdateYear: ot.value.next.setYear
                }, null, 8, ["years", "onUpdateYear"]), [
                  [mt, D.next.year]
                ]),
                J(u("div", null, [
                  $(_t, { weeks: Vt.value }, null, 8, ["weeks"]),
                  $(Qt, {
                    "as-prev-or-next": "",
                    calendar: ot.value.next,
                    weeks: Vt.value,
                    "as-range": st(),
                    "week-number": t.weekNumber,
                    onUpdateDate: g[8] || (g[8] = (x) => jt(x))
                  }, null, 8, ["calendar", "weeks", "as-range", "week-number"])
                ], 512), [
                  [mt, D.next.calendar]
                ])
              ])
            ])) : k("", !0)
          ])
        ]),
        e.autoApply ? k("", !0) : (d(), h("div", pr, [
          u("div", vr, [
            u("div", gr, [
              u("button", {
                type: "button",
                class: "away-apply-picker tc-w-full tc-transition tc-ease-out tc-duration-300 tc-inline-flex tc-justify-center tc-rounded-md tc-border tc-border-transparent tc-shadow-sm tc-px-4 tc-py-2 tc-bg-vtd-primary-600 tc-text-base tc-font-medium tc-text-white hover:tc-bg-vtd-primary-700 focus:tc-outline-none focus:tc-ring-2 focus:tc-ring-offset-2 focus:tc-ring-vtd-primary-500 sm:tc-ml-3 sm:tc-w-auto sm:tc-text-sm dark:tc-ring-offset-vtd-secondary-800 disabled:tc-cursor-not-allowed",
                disabled: e.asSingle ? q.value.length < 1 : q.value.length < 2,
                onClick: g[9] || (g[9] = (x) => Oe()),
                textContent: S(e.options.footer.apply)
              }, null, 8, yr)
            ])
          ])
        ]))
      ])
    ])) : k("", !0) : (d(), j(z(vi), {
      key: 0,
      id: "vtd",
      as: "div",
      class: "tc-relative tc-w-full"
    }, {
      default: P(({ open: x }) => [
        e.overlay && !e.disabled ? (d(), j(z(gi), {
          key: 0,
          class: "tc-fixed tc-inset-0 tc-bg-black tc-opacity-30"
        })) : k("", !0),
        $(z(yi), {
          as: "label",
          class: "tc-relative tc-block",
          onMousedown: Ye,
          onClick: Ye
        }, {
          default: P(() => [
            X(b.$slots, "default", {
              value: T.value,
              placeholder: U.value,
              clear: he
            }, () => [
              J(u("input", ze({
                ref_key: "VtdInputRef",
                ref: N
              }, b.$attrs, {
                "onUpdate:modelValue": g[0] || (g[0] = (y) => L.value = y),
                type: "text",
                class: ["tc-relative tc-block tc-w-full tc-min-w-[300px]", [
                  e.disabled ? "tc-cursor-default tc-opacity-50" : "tc-opacity-100",
                  t.inputClasses || "tc-pl-3 tc-pr-12 tc-rounded-lg tc-overflow-hidden tc-text-base tc-text-vtd-secondary-700 tc-placeholder-vtd-secondary-400 tc-transition-colors tc-bg-white tc-border-0 tc-ring-1 tc-ring-inset tc-ring-gray-300 focus:tc-ring-2 focus:tc-ring-inset focus:tc-ring-tonik-purple dark:tc-bg-vtd-secondary-800 dark:tc-border-vtd-secondary-700 dark:tc-text-vtd-secondary-100 dark:tc-placeholder-vtd-secondary-500 dark:focus:tc-border-vtd-primary-500 dark:focus:tc-ring-opacity-20"
                ]],
                disabled: e.disabled,
                autocomplete: "off",
                "data-lpignore": "true",
                "data-form-type": "other",
                placeholder: U.value,
                onKeyup: gt(qa, ["stop"]),
                onKeydown: g[1] || (g[1] = gt(() => {
                }, ["stop"]))
              }), null, 16, Io), [
                [Tt, L.value]
              ]),
              u("div", Bo, [
                u("button", {
                  type: "button",
                  disabled: e.disabled,
                  class: I([
                    e.disabled ? "tc-cursor-default tc-opacity-50" : "tc-opacity-100",
                    "tc-px-2 tc-py-1 tc-mr-1 focus:tc-outline-none tc-text-vtd-secondary-400 dark:tc-text-opacity-70 tc-rounded-md"
                  ]),
                  onClick: g[2] || (g[2] = (y) => e.disabled ? !1 : T.value ? he() : N.value?.focus())
                }, [
                  X(b.$slots, "inputIcon", { value: T.value }, () => [
                    (d(), h("svg", Po, [
                      T.value ? (d(), h("path", Yo)) : (d(), h("path", Lo))
                    ]))
                  ])
                ], 10, Oo)
              ])
            ])
          ]),
          _: 3
        }),
        (d(), j(Ce, {
          to: "body",
          disabled: !e.teleport
        }, [
          u("div", {
            style: ui(ni.value)
          }, [
            $(ce, {
              "enter-from-class": "tc-opacity-0 tc-translate-y-3",
              "enter-to-class": "tc-opacity-100 tc-translate-y-0",
              "enter-active-class": "tc-transform tc-transition tc-ease-out tc-duration-200",
              "leave-active-class": "tc-transform tc-transition tc-ease-in tc-duration-150",
              "leave-from-class": "tc-opacity-100 tc-translate-y-0",
              "leave-to-class": "tc-opacity-0 tc-translate-y-3"
            }, {
              default: P(() => [
                e.disabled ? k("", !0) : (d(), j(z(bi), {
                  key: 0,
                  as: "div",
                  class: I(e.teleport ? "" : "tc-relative tc-z-50")
                }, {
                  default: P(({ close: y }) => [
                    u("div", {
                      class: I([e.teleport ? "" : "tc-absolute tc-z-50 tc-top-full sm:tc-mt-2.5", !e.teleport && ri(x)])
                    }, [
                      u("div", {
                        ref_key: "VtdRef",
                        ref: V,
                        class: "tc-fixed tc-inset-0 tc-z-50 tc-overflow-y-auto sm:tc-overflow-visible sm:tc-static sm:tc-z-auto tc-bg-white dark:tc-bg-vtd-secondary-800 sm:tc-rounded-lg tc-shadow-sm"
                      }, [
                        u("div", {
                          class: I(["vtd-datepicker tc-static sm:tc-relative tc-w-full tc-bg-white sm:tc-rounded-lg sm:tc-shadow-sm tc-border-0 sm:tc-border tc-border-black/[.1] tc-px-3 tc-py-3 sm:tc-px-4 sm:tc-py-4 dark:tc-bg-vtd-secondary-800 dark:tc-border-vtd-secondary-700/[1]", oi(x)])
                        }, [
                          u("div", Ho, [
                            e.shortcuts ? (d(), j(qe, {
                              key: 0,
                              shortcuts: e.shortcuts,
                              "as-range": st(),
                              "as-single": e.asSingle,
                              i18n: e.options.shortcuts,
                              close: y
                            }, null, 8, ["shortcuts", "as-range", "as-single", "i18n", "close"])) : k("", !0),
                            u("div", Wo, [
                              st() && !e.asSingle ? (d(), h("div", Uo, [...g[10] || (g[10] = [
                                u("div", { class: "tc-h-full tc-border-r tc-border-black/[.1] dark:tc-border-vtd-secondary-700/[1]" }, null, -1)
                              ])])) : k("", !0),
                              u("div", {
                                class: I(["tc-relative", {
                                  "tc-mb-3 sm:tc-mb-0 sm:tc-mr-2 tc-w-full md:tc-w-1/2 lg:tc-w-80": st() && !e.asSingle,
                                  "tc-w-full": !st() && e.asSingle
                                }])
                              }, [
                                $(Gt, {
                                  panel: D.previous,
                                  calendar: ot.value.previous
                                }, null, 8, ["panel", "calendar"]),
                                u("div", No, [
                                  J($(te, {
                                    months: Xt.value,
                                    onUpdateMonth: ot.value.previous.setMonth
                                  }, null, 8, ["months", "onUpdateMonth"]), [
                                    [mt, D.previous.month]
                                  ]),
                                  J($(Jt, {
                                    years: ot.value.previous.years(),
                                    onUpdateYear: ot.value.previous.setYear
                                  }, null, 8, ["years", "onUpdateYear"]), [
                                    [mt, D.previous.year]
                                  ]),
                                  J(u("div", null, [
                                    $(_t, { weeks: Vt.value }, null, 8, ["weeks"]),
                                    $(Qt, {
                                      calendar: ot.value.previous,
                                      weeks: Vt.value,
                                      "as-range": st(),
                                      "week-number": t.weekNumber,
                                      onUpdateDate: (A) => jt(A, y)
                                    }, null, 8, ["calendar", "weeks", "as-range", "week-number", "onUpdateDate"])
                                  ], 512), [
                                    [mt, D.previous.calendar]
                                  ])
                                ])
                              ], 2),
                              st() && !e.asSingle ? (d(), h("div", Fo, [
                                $(Gt, {
                                  "as-prev-or-next": "",
                                  panel: D.next,
                                  calendar: ot.value.next
                                }, null, 8, ["panel", "calendar"]),
                                u("div", qo, [
                                  J($(te, {
                                    months: Xt.value,
                                    onUpdateMonth: ot.value.next.setMonth
                                  }, null, 8, ["months", "onUpdateMonth"]), [
                                    [mt, D.next.month]
                                  ]),
                                  J($(Jt, {
                                    "as-prev-or-next": "",
                                    years: ot.value.next.years(),
                                    onUpdateYear: ot.value.next.setYear
                                  }, null, 8, ["years", "onUpdateYear"]), [
                                    [mt, D.next.year]
                                  ]),
                                  J(u("div", null, [
                                    $(_t, { weeks: Vt.value }, null, 8, ["weeks"]),
                                    $(Qt, {
                                      "as-prev-or-next": "",
                                      calendar: ot.value.next,
                                      weeks: Vt.value,
                                      "as-range": st(),
                                      "week-number": t.weekNumber,
                                      onUpdateDate: (A) => jt(A, y)
                                    }, null, 8, ["calendar", "weeks", "as-range", "week-number", "onUpdateDate"])
                                  ], 512), [
                                    [mt, D.next.calendar]
                                  ])
                                ])
                              ])) : k("", !0)
                            ])
                          ]),
                          e.time ? (d(), h("div", Xo, [
                            u("div", Ko, [
                              u("div", Zo, [
                                u("div", null, [
                                  g[11] || (g[11] = u("p", { class: "tc-font-bold" }, "Start:", -1)),
                                  $(Xe, {
                                    modelValue: it.value,
                                    "onUpdate:modelValue": [
                                      g[3] || (g[3] = (A) => it.value = A),
                                      g[4] || (g[4] = (A) => Be(A, "from"))
                                    ],
                                    "data-test": "hour-from"
                                  }, null, 8, ["modelValue"])
                                ]),
                                u("div", null, [
                                  g[12] || (g[12] = u("p", { class: "tc-font-bold" }, "End:", -1)),
                                  $(Xe, {
                                    modelValue: kt.value,
                                    "onUpdate:modelValue": [
                                      g[5] || (g[5] = (A) => kt.value = A),
                                      g[6] || (g[6] = (A) => Be(A, "to"))
                                    ],
                                    "data-test": "hour-to"
                                  }, null, 8, ["modelValue"])
                                ])
                              ])
                            ]),
                            u("div", Go, [
                              u("button", {
                                type: "button",
                                class: "tc-px-4 tc-py-2 tc-bg-tonik-purple tc-text-white tc-rounded-md tc-font-medium hover:tc-bg-tonik-purple-dark",
                                onClick: (A) => Xa(y)
                              }, " Set time ", 8, Qo)
                            ])
                          ])) : k("", !0),
                          e.autoApply ? (d(), h("div", ir, [
                            u("div", sr, [
                              u("div", nr, [
                                u("button", {
                                  type: "button",
                                  class: "away-cancel-picker tc-w-full tc-transition tc-ease-out tc-duration-300 tc-inline-flex tc-justify-center tc-rounded-md tc-border tc-border-vtd-secondary-300 tc-shadow-sm tc-px-4 tc-py-2 tc-bg-white tc-text-base tc-font-medium tc-text-vtd-secondary-700 hover:tc-bg-vtd-secondary-50 focus:tc-outline-none focus:tc-ring-2 focus:tc-ring-offset-2 focus:tc-ring-vtd-primary-500 sm:tc-mt-0 sm:tc-ml-3 sm:tc-w-auto sm:tc-text-sm dark:tc-ring-offset-vtd-secondary-800",
                                  onClick: (A) => y(),
                                  textContent: S(e.options.footer.cancel)
                                }, null, 8, or)
                              ])
                            ])
                          ])) : (d(), h("div", Jo, [
                            u("div", _o, [
                              u("div", tr, [
                                u("button", {
                                  type: "button",
                                  class: "away-apply-picker tc-w-full tc-transition tc-ease-out tc-duration-300 tc-inline-flex tc-justify-center tc-rounded-md tc-border tc-border-transparent tc-shadow-sm tc-px-4 tc-py-2 tc-bg-vtd-primary-600 tc-text-base tc-font-medium tc-text-white hover:tc-bg-vtd-primary-700 focus:tc-outline-none focus:tc-ring-2 focus:tc-ring-offset-2 focus:tc-ring-vtd-primary-500 sm:tc-ml-3 sm:tc-w-auto sm:tc-text-sm dark:tc-ring-offset-vtd-secondary-800 disabled:tc-cursor-not-allowed",
                                  disabled: e.asSingle ? q.value.length < 1 : q.value.length < 2,
                                  onClick: (A) => Oe(y),
                                  textContent: S(e.options.footer.apply)
                                }, null, 8, er),
                                u("button", {
                                  type: "button",
                                  class: "tc-mt-3 away-cancel-picker tc-w-full tc-transition tc-ease-out tc-duration-300 tc-inline-flex tc-justify-center tc-rounded-md tc-border tc-border-vtd-secondary-300 tc-shadow-sm tc-px-4 tc-py-2 tc-bg-white tc-text-base tc-font-medium tc-text-vtd-secondary-700 hover:tc-bg-vtd-secondary-50 focus:tc-outline-none focus:tc-ring-2 focus:tc-ring-offset-2 focus:tc-ring-vtd-primary-500 sm:tc-mt-0 sm:tc-ml-3 sm:tc-w-auto sm:tc-text-sm dark:tc-ring-offset-vtd-secondary-800",
                                  onClick: (A) => y(),
                                  textContent: S(e.options.footer.cancel)
                                }, null, 8, ar)
                              ])
                            ])
                          ]))
                        ], 2)
                      ], 512)
                    ], 2)
                  ]),
                  _: 2
                }, 1032, ["class"]))
              ]),
              _: 2
            }, 1024)
          ], 4)
        ], 8, ["disabled"]))
      ]),
      _: 3
    }));
  }
}), br = ["data-test", "for"], xr = {
  key: 0,
  class: "tc-text-red-500"
}, wr = { key: 1 }, kr = ["data-test"], Ed = {
  __name: "DatePicker",
  props: /* @__PURE__ */ tt({
    disabled: {
      type: Boolean,
      default: !1
    },
    dataTest: {
      type: String,
      required: !0
    },
    placeholder: {
      type: String,
      default: "Select"
    },
    label: {
      type: String,
      default: () => null
    },
    v: {
      type: Object,
      default: () => {
      }
    },
    inline: {
      type: Boolean,
      default: !1
    },
    showError: {
      type: Boolean,
      default: !0
    },
    time: {
      type: Boolean,
      default: () => !1
    },
    disableDate: {
      type: Function,
      default: () => !1
    },
    teleport: {
      type: Boolean,
      default: !1
    }
  }, {
    modelValue: { type: Array, default: [] },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ tt(["input", "update:modelValue"], ["update:modelValue"]),
  setup(t, { emit: i }) {
    const a = i, e = ft(t, "modelValue"), n = t, s = nt(() => n.time ? {
      date: "YYYY-MM-DD HH:mm",
      month: "MMM",
      preview: "MM/DD/YYYY HH:mm A"
    } : {
      date: "YYYY-MM-DD",
      month: "MMM",
      preview: "MM/DD/YYYY"
    });
    return rt(e, () => {
      a("update:modelValue", e.value);
    }), (c, o) => (d(), h(Y, null, [
      t.label ? (d(), h("label", {
        key: 0,
        "data-test": t.dataTest + "-label",
        for: t.dataTest,
        class: "tc-block tc-mb-2 tc-text-base tc-font-medium tc-text-gray-900"
      }, [
        _(S(t.label) + " ", 1),
        t.v?.required ? (d(), h("span", xr, "*")) : k("", !0)
      ], 8, br)) : k("", !0),
      $(Sa, {
        modelValue: e.value,
        "onUpdate:modelValue": o[0] || (o[0] = (l) => e.value = l),
        disabled: t.disabled,
        formatter: s.value,
        "no-input": t.inline,
        placeholder: t.placeholder,
        "disable-date": n.disableDate,
        teleport: t.teleport,
        "as-single": ""
      }, null, 8, ["modelValue", "disabled", "formatter", "no-input", "placeholder", "disable-date", "teleport"]),
      t.showError && t.v?.$invalid ? (d(), h("span", wr, [
        (d(!0), h(Y, null, K(t.v?.$silentErrors, (l, m) => (d(), h("p", {
          key: m,
          class: "tc-mt-2 tc-text-sm tc-text-red-600 dark:tc-text-red-400"
        }, [
          u("span", {
            "data-test": t.dataTest + "-email-error" + l.$uid,
            class: "tc-font-medium"
          }, S(l.$message), 9, kr)
        ]))), 128))
      ])) : k("", !0)
    ], 64));
  }
}, $r = { class: "tc-isolate tc-inline-flex tc-items-center" }, jd = {
  __name: "DatePrevNextPicker",
  props: {
    modelValue: { type: Array, required: !1, default: [null, null] },
    modelModifiers: {}
  },
  emits: /* @__PURE__ */ tt(["update:modelValue"], ["update:modelValue"]),
  setup(t, { emit: i }) {
    const a = i, e = ft(t, "modelValue"), n = B(e.value[0]), s = B(e.value[1]);
    rt(e, ([o, l]) => {
      n.value = o, s.value = l;
    });
    const r = () => {
      const o = p(n.value, "YYYY-MM-DD"), l = p(s.value, "YYYY-MM-DD");
      l.diff(o, "years") === l.diff(o, "years", !0) ? (s.value = o.clone().subtract(1, "days"), n.value = s.value.clone().subtract(l.diff(o, "years"), "years")) : o.format("YYYY-MM-DD") === o.clone().startOf("months").format("YYYY-MM-DD") && l.format("YYYY-MM-DD") === l.clone().endOf("months").format("YYYY-MM-DD") ? (s.value = o.clone().subtract(1, "days"), n.value = s.value.clone().subtract(l.diff(o, "months"), "months").startOf("months")) : l.diff(o, "days", !0) === 7 ? (s.value = o.clone().subtract(1, "days"), n.value = s.value.clone().subtract(l.diff(o, "weeks"), "weeks")) : (s.value = o.clone().subtract(1, "days"), n.value = s.value.clone().subtract(l.diff(o, "days"), "days")), a("update:modelValue", [
        n.value.format("YYYY-MM-DD"),
        s.value.format("YYYY-MM-DD")
      ]);
    }, c = () => {
      const o = p(n.value, "YYYY-MM-DD"), l = p(s.value, "YYYY-MM-DD");
      l.diff(o, "years") === l.diff(o, "years", !0) ? (n.value = l.clone().add(1, "days"), s.value = n.value.clone().add(l.diff(o, "years"), "years")) : o.format("YYYY-MM-DD") === o.clone().startOf("months").format("YYYY-MM-DD") && l.format("YYYY-MM-DD") === l.clone().endOf("months").format("YYYY-MM-DD") ? (n.value = l.clone().add(1, "days"), s.value = n.value.clone().add(l.diff(o, "months"), "months").endOf("months")) : l.diff(o, "days", !0) === 7 ? (n.value = l.clone().add(1, "days"), s.value = n.value.clone().add(l.diff(o, "weeks"), "weeks")) : (n.value = l.clone().add(1, "days"), s.value = n.value.clone().add(l.diff(o, "days"), "days")), a("update:modelValue", [
        n.value.format("YYYY-MM-DD"),
        s.value.format("YYYY-MM-DD")
      ]);
    };
    return (o, l) => (d(), h("span", $r, [
      u("button", {
        class: I([{ disabled: !1 }, "tc-relative tc-inline-flex tc-items-center tc-px-2 tc-py-2 tc-text-gray-800 hover:tc-text-gray-400 focus:tc-z-10"]),
        type: "button",
        onClick: r
      }, [
        $(z(Ri), {
          class: "tc-size-5 tc-text-gray-400",
          "aria-hidden": "true"
        }),
        l[0] || (l[0] = u("span", { class: "tc-uppercase tc-font-semibold tc-text-sm" }, "Previous", -1))
      ], 2),
      l[2] || (l[2] = u("div", { class: "tc-text-gray-300" }, "|", -1)),
      u("button", {
        class: I([{ disabled: !1 }, "tc-relative -tc-ml-px tc-inline-flex tc-items-center tc-px-2 tc-py-2 tc-text-gray-800 hover:tc-text-gray-400 focus:tc-z-10"]),
        type: "button",
        onClick: c
      }, [
        l[1] || (l[1] = u("span", { class: "tc-uppercase tc-font-semibold tc-text-sm" }, "Next", -1)),
        $(z(Ti), {
          class: "tc-size-5 tc-text-gray-400",
          "aria-hidden": "true"
        })
      ], 2)
    ]));
  }
}, Mr = { class: "tc-flex" }, Sr = { key: 0 }, Ar = ["data-test"], Id = {
  __name: "DateRangePicker",
  props: /* @__PURE__ */ tt({
    disabled: {
      type: Boolean,
      default: !1
    },
    placeholder: {
      type: String,
      default: "Select"
    },
    v: {
      type: Object,
      default: () => {
      }
    },
    inline: {
      type: Boolean,
      default: !1
    },
    showError: {
      type: Boolean,
      default: !0
    },
    dataTest: {
      type: String,
      required: !0
    },
    shortcutsOverride: {
      type: Function,
      default: void 0
    },
    time: {
      type: Boolean,
      default: () => !1
    },
    disableDate: {
      type: Function,
      default: () => !1
    }
  }, {
    modelValue: { required: !1, type: Array, default: [null, null] },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ tt(["update:modelValue"], ["update:modelValue"]),
  setup(t, { emit: i }) {
    const a = i, e = ft(t, "modelValue"), n = t, s = () => [
      {
        label: "Past 1 week",
        atClick: () => [p().startOf("week"), p().endOf("week")]
      },
      {
        label: "Past 1 month",
        atClick: () => [p().startOf("month"), p().endOf("month")]
      },
      {
        label: "Past 3 months",
        atClick: () => [p().subtract(2, "months").startOf("month"), p().endOf("month")]
      },
      {
        label: "Past 6 months",
        atClick: () => [p().subtract(5, "months").startOf("month"), p().endOf("month")]
      },
      {
        label: "Past 1 year",
        atClick: () => [p().subtract(11, "months").startOf("month"), p().endOf("month")]
      }
    ], r = nt(() => n.time ? {
      date: "YYYY-MM-DD HH:mm",
      month: "MMM",
      preview: "MM/DD/YYYY HH:mm A"
    } : {
      date: "YYYY-MM-DD",
      month: "MMM",
      preview: "MM/DD/YYYY"
    });
    return rt(e, () => {
      a("update:modelValue", e.value);
    }), (o, l) => (d(), h("div", Mr, [
      $(Sa, {
        modelValue: e.value,
        "onUpdate:modelValue": l[0] || (l[0] = (m) => e.value = m),
        disabled: t.disabled,
        formatter: r.value,
        "no-input": t.inline,
        placeholder: t.placeholder,
        shortcuts: n.shortcutsOverride || s,
        "as-single": "",
        "input-classes": "",
        "use-range": "",
        time: n.time,
        "disable-date": n.disableDate
      }, null, 8, ["modelValue", "disabled", "formatter", "no-input", "placeholder", "shortcuts", "time", "disable-date"]),
      t.showError && t.v?.$invalid ? (d(), h("span", Sr, [
        (d(!0), h(Y, null, K(t.v?.$silentErrors, (m, f) => (d(), h("p", {
          key: f,
          class: "tc-mt-2 tc-text-sm tc-text-red-600 dark:tc-text-red-400"
        }, [
          u("span", {
            "data-test": t.dataTest + "-error" + m.$uid,
            class: "tc-font-medium"
          }, S(m.$message), 9, Ar)
        ]))), 128))
      ])) : k("", !0)
    ]));
  }
}, zr = ["data-test", "for"], Cr = {
  key: 0,
  class: "tc-text-red-500"
}, Rr = ["id", "data-test", "disabled", "multiple"], Tr = {
  key: 0,
  value: [],
  disabled: "",
  hidden: "",
  class: "whitespace-nowrap"
}, Vr = ["value"], Dr = {
  key: 1,
  class: "tc-mt-2 tc-text-sm tc-text-gray-500 dark:tc-text-gray-400"
}, Er = {
  key: 2,
  class: "tc-mt-2 tc-text-sm tc-text-green-600 dark:tc-text-green-400"
}, jr = {
  key: 3,
  class: "block tc-mb-2"
}, Ir = ["data-test"], Br = {
  __name: "InputSelect",
  props: /* @__PURE__ */ tt({
    label: {
      type: String,
      default: null
    },
    placeholder: {
      type: String,
      default: ""
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    showError: {
      type: Boolean,
      default: !0
    },
    multiple: {
      type: Boolean,
      default: !1
    },
    options: {
      type: Array,
      default: () => []
    },
    v: {
      type: Object,
      default: () => {
      }
    },
    dataTest: {
      type: String,
      required: !0
    }
  }, {
    modelValue: { default: null, required: !1, type: [String, Array, Number] },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ tt(["update:modelValue"], ["update:modelValue"]),
  setup(t, { emit: i }) {
    const a = ft(t, "modelValue"), e = i;
    return rt(a, () => {
      e("update:modelValue", a.value);
    }), (s, r) => (d(), h("div", null, [
      t.label ? (d(), h("label", {
        key: 0,
        "data-test": t.dataTest + "-label",
        for: t.dataTest,
        class: "tc-block tc-mb-2 tc-text-base tc-font-medium tc-text-gray-900"
      }, [
        _(S(t.label) + " ", 1),
        t.v?.required ? (d(), h("span", Cr, "*")) : k("", !0)
      ], 8, zr)) : k("", !0),
      J(u("select", {
        id: t.dataTest,
        "onUpdate:modelValue": r[0] || (r[0] = (c) => a.value = c),
        "data-test": t.dataTest + "-select",
        disabled: t.disabled,
        multiple: t.multiple,
        class: I(["tc-block tc-w-full tc-rounded-lg tc-px-4 tc-py-2 tc-text-gray-900 tc-text-base border border-gray-400 sm:border-0", {
          "tc-border-red-500 tc-text-red-500 tc-ring-red-500 placeholder:tc-text-red-500 focus:tc-border-red-500 focus:tc-ring-2 focus:tc-ring-inset focus:tc-ring-red-500": t.v?.$invalid,
          "tc-border-0 tc-ring-1 tc-ring-inset tc-ring-gray-300 tc-shadow-sm placeholder:tc-text-black focus:tc-ring-2 focus:tc-ring-inset focus:tc-ring-tonik-purple": !t.v?.$invalid,
          disabled: t.disabled
        }])
      }, [
        t.placeholder ? (d(), h("option", Tr, S(t.placeholder), 1)) : k("", !0),
        (d(!0), h(Y, null, K(t.options, (c, o) => (d(), h("option", {
          key: o,
          value: c.value,
          class: "whitespace-nowrap"
        }, S(c.label), 9, Vr))), 128))
      ], 10, Rr), [
        [ra, a.value]
      ]),
      s.$slots.info ? (d(), h("p", Dr, [
        X(s.$slots, "info")
      ])) : k("", !0),
      s.$slots.success ? (d(), h("p", Er, [
        X(s.$slots, "success")
      ])) : k("", !0),
      t.showError && t.v?.$invalid ? (d(), h("span", jr, [
        (d(!0), h(Y, null, K(t.v?.$silentErrors, (c, o) => (d(), h("p", {
          key: o,
          class: "tc-text-sm tc-text-red-600 dark:tc-text-red-400"
        }, [
          u("span", {
            "data-test": t.dataTest + "-email-error" + c.$uid,
            class: "tc-font-medium"
          }, S(c.$message), 9, Ir)
        ]))), 128))
      ])) : k("", !0)
    ]));
  }
}, Or = ["data-test", "disabled"], Et = {
  __name: "FormButton",
  props: {
    disabled: {
      type: Boolean,
      default: !1
    },
    type: {
      type: String,
      default: "primary"
    },
    dataTest: {
      type: String,
      required: !0
    },
    size: {
      type: String,
      default: "md"
    }
  },
  emits: ["click"],
  setup(t, { emit: i }) {
    const a = i;
    return (e, n) => (d(), h("button", {
      class: I([
        "tc-font-bold tc-rounded tc-text-base",
        t.disabled ? "tc-bg-tp-grey-300 tc-text-white" : t.type === "danger" ? "tc-bg-red-500 tc-text-white hover:tc-bg-red-600 focus:tc-outline-none" : t.type === "gray" ? "tc-bg-tp-grey-300 tc-text-gray-400" : t.type === "black-outline" ? "tc-bg-transparent tc-border-2 tc-border-tp-grey-600 tc-rounded-md tc-px-4 tc-py-2" : t.type === "primary" ? "tc-bg-tonik-purple hover:tc-bg-tonik-purple-dark tc-text-white" : t.type === "primary-outline" ? "tc-bg-transparent tc-text-tp-primary tc-border-tp-primary tc-border hover:tc-bg-tp-primary hover:tc-text-white" : t.type === "secondary" ? "tc-bg-tp-secondary hover:tc-bg-tp-secondary-dark tc-text-gray-800" : t.type === "secondary-outline" ? "tc-bg-transparent tc-text-tp-secondary tc-border-tp-secondary tc-border hover:tc-bg-tp-secondary hover:tc-text-white" : "tc-bg-blue-500 tc-text-white hover:tc-bg-blue-700",
        t.size === "sm" ? "tc-text-sm tc-px-4 tc-py-2.5" : t.size === "md" ? "tc-text-base tc-px-5 tc-py-3" : t.size === "xs" ? "tc-text-xs tc-px-2 tc-py-1" : "tc-text-lg tc-px-8 tc-py-3"
      ]),
      "data-test": t.dataTest + "-button",
      disabled: t.disabled,
      onClick: n[0] || (n[0] = (s) => a("click"))
    }, [
      X(e.$slots, "default", {
        dataTest: t.dataTest + "-text"
      }, () => [
        _(S(t.dataTest), 1)
      ])
    ], 10, Or));
  }
}, Pr = { class: "tc-font-bold tc-text-sm tc-text-black" }, Yr = { class: "py-1" }, Lr = ["onClick"], Hr = ["data-test", "disabled"], Bd = {
  __name: "DownloadButton",
  props: {
    data: Blob,
    disabled: {
      type: Boolean,
      default: !1
    },
    filename: {
      type: String,
      default: ""
    },
    async: {
      type: Boolean,
      default: !1
    },
    dataTest: {
      type: String,
      required: !0
    },
    options: {
      type: Array,
      default: () => []
    }
  },
  emits: ["download", "asyncDone"],
  setup(t, { emit: i }) {
    const a = t, e = i;
    return rt(() => a.data, async (n, s) => {
      if (a.data === null)
        return;
      if (a.async) {
        const o = n instanceof Blob ? await n.text() : n;
        e("asyncDone", o);
        return;
      }
      const r = window.URL.createObjectURL(new Blob([n])), c = document.createElement("a");
      c.href = r, c.setAttribute("download", a.filename), document.body.appendChild(c), c.click();
    }), (n, s) => a.options.length >= 1 ? (d(), j(z(da), {
      key: 0,
      as: "div",
      class: "relative inline-block text-left"
    }, {
      default: P(() => [
        u("div", null, [
          $(z(ua), {
            "data-test": t.dataTest + "-download-button",
            disabled: t.disabled,
            class: "tc-flex tc-items-center tc-bg-transparent tc-border-2 tc-border-tp-grey-600 tc-rounded-md tc-px-4 tc-py-2"
          }, {
            default: P(() => [
              $(z(Ue), { class: "tc-size-3 tc-mr-3 tc-text-black" }),
              u("span", Pr, [
                X(n.$slots, "text", {}, () => [
                  s[1] || (s[1] = _("Download", -1))
                ])
              ])
            ]),
            _: 3
          }, 8, ["data-test", "disabled"])
        ]),
        $(ce, {
          "enter-active-class": "transition ease-out duration-100",
          "enter-from-class": "transform opacity-0 scale-95",
          "enter-to-class": "transform opacity-100 scale-100",
          "leave-active-class": "transition ease-in duration-75",
          "leave-from-class": "transform opacity-100 scale-100",
          "leave-to-class": "transform opacity-0 scale-95"
        }, {
          default: P(() => [
            $(z(ha), { class: "tc-absolute tc-right-0 tc-z-1 tc-w-56 tc-origin-top-right tc-rounded-md tc-bg-white tc-shadow-lg tc-border tc-border-tp-grey-300 focus:tc-outline-none" }, {
              default: P(() => [
                u("div", Yr, [
                  (d(!0), h(Y, null, K(a.options, (r) => (d(), j(z(ma), {
                    key: `item-${r.key}`
                  }, {
                    default: P(({ active: c }) => [
                      u("div", {
                        class: I([c ? "tc-bg-gray-100 tc-text-gray-900 tc-outline-none" : "tc-text-gray-700", "tc-block tc-px-4 tc-py-2 tc-text-sm tc-cursor-pointer"]),
                        onClick: (o) => e("download", r.type)
                      }, S(r.label), 11, Lr)
                    ]),
                    _: 2
                  }, 1024))), 128))
                ])
              ]),
              _: 1
            })
          ]),
          _: 1
        })
      ]),
      _: 3
    })) : (d(), h("button", {
      key: 1,
      "data-test": t.dataTest + "-download-button",
      disabled: t.disabled,
      class: "tc-flex tc-items-center tc-bg-transparent tc-border-2 tc-border-tp-grey-600 tc-rounded-md tc-px-4 tc-py-2",
      onClick: s[0] || (s[0] = (r) => e("download"))
    }, [
      $(z(Ue), { class: "tc-size-3 tc-mr-3" }),
      s[2] || (s[2] = u("span", { class: "tc-font-bold tc-text-sm" }, "Download", -1))
    ], 8, Hr));
  }
}, Wr = { "aria-label": "Progress" }, Ur = {
  class: "tc-flex tc-items-center",
  role: "list"
}, Nr = ["onClick"], Fr = { class: "tc-sr-only" }, qr = ["onClick"], Xr = { class: "tc-sr-only" }, Kr = ["onClick"], Zr = { class: "tc-sr-only" }, Od = {
  __name: "StepBar",
  props: {
    steps: {
      type: Array,
      default: () => []
    }
  },
  emits: ["click"],
  setup(t, { emit: i }) {
    const a = i, e = (n) => {
      a("click", n);
    };
    return (n, s) => (d(), h("nav", Wr, [
      u("ol", Ur, [
        (d(!0), h(Y, null, K(t.steps, (r, c) => (d(), h("li", {
          key: r.name,
          class: I([
            c !== t.steps.length - 1 ? "tc-pr-8 sm:tc-pr-20" : "",
            "tc-relative"
          ])
        }, [
          r.status === "complete" ? (d(), h(Y, { key: 0 }, [
            s[1] || (s[1] = u("div", {
              "aria-hidden": "true",
              class: "tc-absolute tc-inset-0 tc-flex tc-items-center"
            }, [
              u("div", { class: "tc-h-1.5 tc-w-full tc-bg-green-1" })
            ], -1)),
            u("a", {
              class: "tc-cursor-pointer tc-relative tc-flex tc-h-6 tc-w-6 tc-items-center tc-justify-center tc-rounded-full tc-bg-green-1 hover:tc-bg-green-1",
              onClick: (o) => e(r)
            }, [
              s[0] || (s[0] = u("svg", {
                width: "14",
                height: "10",
                viewBox: "0 0 12 8",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg"
              }, [
                u("path", {
                  d: "M1.83398 4.41667L5.16732 6.91667L11.0007 1.5",
                  stroke: "#1F2931",
                  "stroke-width": "2",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                })
              ], -1)),
              u("span", Fr, S(r.name), 1)
            ], 8, Nr)
          ], 64)) : r.status === "current" ? (d(), h(Y, { key: 1 }, [
            s[3] || (s[3] = u("div", {
              "aria-hidden": "true",
              class: "tc-cursor-pointer tc-absolute tc-inset-0 tc-flex tc-items-center"
            }, [
              u("div", { class: "tc-h-1.5 tc-w-full tc-bg-grey-2" })
            ], -1)),
            u("a", {
              "aria-current": "step",
              class: "tc-cursor-pointer tc-relative tc-flex tc-h-6 tc-w-6 tc-items-center tc-justify-center tc-rounded-full tc-border-4 tc-border-green-1 bg-white",
              onClick: (o) => e(r)
            }, [
              s[2] || (s[2] = u("span", {
                "aria-hidden": "true",
                class: "tc-h-1.5 tc-w-2.5 tc-rounded-full tc-bg-white"
              }, null, -1)),
              u("span", Xr, S(r.name), 1)
            ], 8, qr)
          ], 64)) : (d(), h(Y, { key: 2 }, [
            s[4] || (s[4] = u("div", {
              "aria-hidden": "true",
              class: "tc-absolute tc-inset-0 tc-flex tc-items-center"
            }, [
              u("div", { class: "tc-h-1.5 tc-w-full tc-bg-grey-2" })
            ], -1)),
            u("a", {
              class: "tc-cursor-pointer tc-group tc-relative tc-flex tc-h-6 tc-w-6 tc-items-center tc-justify-center tc-rounded-full tc-border-4 tc-border-grey-2 tc-bg-white",
              onClick: (o) => e(r)
            }, [
              u("span", Zr, S(r.name), 1)
            ], 8, Kr)
          ], 64))
        ], 2))), 128))
      ])
    ]));
  }
}, Gr = { class: "tc-flex tc-min-h-full tc-items-end tc-justify-center tc-p-4 tc-text-center sm:tc-items-center sm:tc-p-0" }, Qr = { class: "tc-absolute tc-right-0 tc-top-0 tc-pr-4 tc-pt-4 sm:tc-block" }, Jr = { class: "sm:tc-flex sm:tc-items-start sm:tc-justify-center" }, _r = { class: "tc-mt-3 sm:tc-ml-4 sm:tc-mt-0 sm:tc-text-left tc-w-full" }, tc = { class: "tc-mt-2" }, ec = { class: "tc-text-base tc-text-gray-500" }, ac = {
  key: 0,
  class: "tc-mt-5 sm:tc-mt-4 sm:tc-flex"
}, Pd = {
  __name: "ModalPopup",
  props: {
    scrollable: {
      type: Boolean,
      default: !0
    },
    buttons: {
      type: Boolean,
      default: !0
    },
    closeOutside: {
      type: Boolean,
      default: !0
    },
    backdrop: {
      type: Boolean,
      default: !0
    },
    size: {
      type: String,
      default: "sm"
    },
    zindex: {
      type: Number,
      default: 10
    }
  },
  emits: ["close", "save"],
  setup(t, { emit: i }) {
    const a = i, e = t, n = {
      sm: "tc-min-w-lg",
      md: "tc-min-w-2xl",
      lg: "tc-min-w-5xl"
    }, s = {
      10: "tc-z-10",
      15: "tc-z-15",
      20: "tc-z-20",
      25: "tc-z-25"
    };
    function r() {
      e.closeOutside && a("close");
    }
    return (c, o) => (d(), j(z(xi), {
      show: !0,
      as: "template",
      onClose: o[3] || (o[3] = (l) => r())
    }, {
      default: P(() => [
        $(z(wi), {
          as: "div",
          class: I(`relative ${s[t.zindex]}`)
        }, {
          default: P(() => [
            $(z(We), {
              as: "template",
              enter: "ease-out duration-300",
              "enter-from": "opacity-0",
              "enter-to": "opacity-100",
              leave: "ease-in duration-200",
              "leave-from": "opacity-100",
              "leave-to": "opacity-0"
            }, {
              default: P(() => [
                e.backdrop ? (d(), h("div", {
                  key: 0,
                  class: I(`fixed ${s[t.zindex]} tc-inset-0 tc-bg-gray-500 tc-bg-opacity-75 tc-transition-opacity`)
                }, null, 2)) : k("", !0)
              ]),
              _: 1
            }),
            u("div", {
              class: I(`tc-fixed tc-inset-0 ${s[t.zindex]} tc-w-full tc-overflow-y-auto`)
            }, [
              u("div", Gr, [
                $(z(We), {
                  as: "template",
                  enter: "ease-out duration-300",
                  "enter-from": "opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95",
                  "enter-to": "opacity-100 translate-y-0 sm:scale-100",
                  leave: "ease-in duration-200",
                  "leave-from": "opacity-100 translate-y-0 sm:scale-100",
                  "leave-to": "opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
                }, {
                  default: P(() => [
                    $(z(ki), {
                      class: I(`tc-relative tc-transform tc-overflow-hidden tc-rounded-lg tc-bg-white tc-px-4 tc-pb-4 tc-pt-5 tc-text-left tc-shadow-xl tc-transition-all sm:tc-my-8 sm:tc-p-6 ${n[t.size]}`)
                    }, {
                      default: P(() => [
                        u("div", Qr, [
                          u("button", {
                            class: "tc-rounded-md tc-bg-white tc-text-gray-400 hover:tc-text-gray-500 focus:tc-outline-none focus:tc-ring-0",
                            type: "button",
                            onClick: o[0] || (o[0] = (l) => a("close"))
                          }, [
                            o[4] || (o[4] = u("span", { class: "sr-only" }, "Close", -1)),
                            $(z(Ui), {
                              "aria-hidden": "true",
                              class: "tc-size-6"
                            })
                          ])
                        ]),
                        u("div", Jr, [
                          u("div", _r, [
                            $(z($i), {
                              as: "h2",
                              class: "tc-text-lg tc-font-semibold tc-leading-6 tc-text-gray-900"
                            }, {
                              default: P(() => [
                                X(c.$slots, "title")
                              ]),
                              _: 3
                            }),
                            u("div", tc, [
                              u("p", ec, [
                                X(c.$slots, "content")
                              ])
                            ])
                          ])
                        ]),
                        t.buttons ? (d(), h("div", ac, [
                          X(c.$slots, "buttons", { class: "tc-flex-col" }, () => [
                            $(Et, {
                              class: "tc-justify-center",
                              "data-test": "cancel-app",
                              type: "secondary-bordered",
                              onClick: o[1] || (o[1] = (l) => a("close"))
                            }, {
                              default: P(() => [...o[5] || (o[5] = [
                                _(" Cancel ", -1)
                              ])]),
                              _: 1
                            }),
                            $(Et, {
                              class: "tc-justify-center tc-ml-4",
                              "data-test": "save-app",
                              type: "primary",
                              onClick: o[2] || (o[2] = (l) => a("save"))
                            }, {
                              default: P(() => [...o[6] || (o[6] = [
                                _(" Save ", -1)
                              ])]),
                              _: 1
                            })
                          ])
                        ])) : k("", !0)
                      ]),
                      _: 3
                    }, 8, ["class"])
                  ]),
                  _: 3
                })
              ])
            ], 2)
          ]),
          _: 3
        }, 8, ["class"])
      ]),
      _: 3
    }));
  }
};
function ic(t) {
  B(null);
  let i = null;
  const a = async () => {
    if (!(typeof window > "u"))
      return i || (i = (await import("plotly.js-dist-min")).default, i);
  }, e = async () => {
    if (typeof window > "u") return;
    const s = await a();
    s && s.newPlot(
      t.id,
      t.getData(),
      t.layout || {},
      {
        showSendToCloud: !0,
        responsive: !0
      }
    );
  }, n = async () => {
    if (typeof window > "u") return;
    const s = await a();
    s && s.react(
      t.id,
      t.getData(),
      t.layout || {},
      {
        responsive: !0,
        modeBarButtonsToRemove: ["toImage"],
        displaylogo: !1
      }
    );
  };
  return re(() => {
    e();
  }), rt(
    () => t,
    () => {
      n();
    },
    { deep: !0 }
  ), Ae(() => {
    i && i.purge(t.id);
  }), {
    drawPlot: e,
    updatePlot: n
  };
}
const sc = ["id"], Yd = {
  __name: "ChartComponent",
  props: {
    id: { type: String, required: !0 },
    data: { type: Array, required: !0 },
    config: { type: Object, default: () => ({}) }
  },
  setup(t) {
    const i = () => "#" + Math.floor(Math.random() * 16777215).toString(16), a = [
      "#1f77b4",
      "#185a88",
      "#ff7f0e",
      "#E71D36",
      "#ad8bcc",
      "#9467bd",
      "#7b49a8",
      "#8c564b",
      "#e377c2",
      "#7f7f7f",
      "#bcbd22",
      "#0062cc",
      "#6610f2",
      "#6f42c1",
      "#e83e8c",
      "#dc3545",
      "#fd7e14",
      "#ffc107",
      "#28a745",
      "#6c757d",
      "#343a40",
      "#007bff"
    ], e = t, n = () => e.config?.layout?.colorway && Array.isArray(e.config.layout.colorway) ? e.config.layout.colorway : a;
    function s(c) {
      if (!c || !Array.isArray(c) || c.length === 0)
        return [];
      const { x: o, headers: l, type: m, opacity: f, options: v } = e.config, M = Object.keys(l), C = M.reduce((H, T) => ({ ...H, [T]: [] }), { x: [] }), V = c.reduce((H, T) => {
        const L = M.reduce((Z, it) => (Z[it] = [...Z[it], T[it]], Z), C);
        return L.x = [...H.x, T[o]], L;
      }, C), N = V.x;
      delete V.x;
      const { parents: et } = e.config, U = n();
      switch (m) {
        case "pie":
          return Object.keys(V).reduce((H, T) => [...H, {
            values: V[T],
            labels: N,
            type: m,
            ...v ? v[T] || {} : {}
          }], []);
        case "treemap":
          return Object.keys(V).reduce((H, T) => [...H, {
            type: "treemap",
            labels: N,
            parents: et,
            values: V[T],
            textinfo: "label+value+percent entry",
            ...v ? v[T] || {} : {}
          }], []);
        case "bar":
          return Object.keys(V).reduce((H, T, L) => [...H, {
            x: N,
            y: V[T],
            name: l[T],
            marker: { color: U[L] ?? i() },
            type: m,
            opacity: 1,
            ...v ? v[T] || {} : {}
          }], []);
        default:
          return Object.keys(V).reduce((H, T, L) => [...H, {
            x: N,
            y: V[T],
            name: l[T],
            type: m || "scatter",
            opacity: f && L > 0 ? f : 1,
            marker: { color: U[L] ?? i() },
            ...v ? v[T] || {} : {}
          }], []);
      }
    }
    const r = () => s(e.data);
    return ic({
      id: e.id,
      layout: e.config.layout,
      getData: r
    }), (c, o) => (d(), h("div", { id: t.id }, null, 8, sc));
  }
};
function Ke(t, i) {
  var a = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var e = Object.getOwnPropertySymbols(t);
    i && (e = e.filter((function(n) {
      return Object.getOwnPropertyDescriptor(t, n).enumerable;
    }))), a.push.apply(a, e);
  }
  return a;
}
function G(t) {
  for (var i = 1; i < arguments.length; i++) {
    var a = arguments[i] != null ? arguments[i] : {};
    i % 2 ? Ke(Object(a), !0).forEach((function(e) {
      yt(t, e, a[e]);
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(a)) : Ke(Object(a)).forEach((function(e) {
      Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(a, e));
    }));
  }
  return t;
}
function yt(t, i, a) {
  return i in t ? Object.defineProperty(t, i, { value: a, enumerable: !0, configurable: !0, writable: !0 }) : t[i] = a, t;
}
function nc(t, i) {
  if (t == null) return {};
  var a, e, n = (function(r, c) {
    if (r == null) return {};
    var o, l, m = {}, f = Object.keys(r);
    for (l = 0; l < f.length; l++) o = f[l], c.indexOf(o) >= 0 || (m[o] = r[o]);
    return m;
  })(t, i);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(t);
    for (e = 0; e < s.length; e++) a = s[e], i.indexOf(a) >= 0 || Object.prototype.propertyIsEnumerable.call(t, a) && (n[a] = t[a]);
  }
  return n;
}
function Ot(t) {
  return (function(i) {
    if (Array.isArray(i)) return me(i);
  })(t) || (function(i) {
    if (typeof Symbol < "u" && i[Symbol.iterator] != null || i["@@iterator"] != null) return Array.from(i);
  })(t) || (function(i, a) {
    if (i) {
      if (typeof i == "string") return me(i, a);
      var e = Object.prototype.toString.call(i).slice(8, -1);
      if (e === "Object" && i.constructor && (e = i.constructor.name), e === "Map" || e === "Set") return Array.from(i);
      if (e === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e)) return me(i, a);
    }
  })(t) || (function() {
    throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
  })();
}
function me(t, i) {
  (i == null || i > t.length) && (i = t.length);
  for (var a = 0, e = new Array(i); a < i; a++) e[a] = t[a];
  return e;
}
var Ze, oc, ee, ct = (Ze = function(t) {
  (function() {
    var i = {}.hasOwnProperty;
    function a() {
      for (var e = [], n = 0; n < arguments.length; n++) {
        var s = arguments[n];
        if (s) {
          var r = typeof s;
          if (r === "string" || r === "number") e.push(s);
          else if (Array.isArray(s)) {
            if (s.length) {
              var c = a.apply(null, s);
              c && e.push(c);
            }
          } else if (r === "object") if (s.toString === Object.prototype.toString) for (var o in s) i.call(s, o) && s[o] && e.push(o);
          else e.push(s.toString());
        }
      }
      return e.join(" ");
    }
    t.exports ? (a.default = a, t.exports = a) : window.classNames = a;
  })();
}, Ze(ee = { path: oc, exports: {}, require: function(t, i) {
  return (function() {
    throw new Error("Dynamic requires are not currently supported by @rollup/plugin-commonjs");
  })(i == null && ee.path);
} }, ee.exports), ee.exports), wt = function(t) {
  return function(i, a) {
    if (!i) return t;
    var e;
    typeof i == "string" ? e = i : a = i;
    var n = t;
    return e && (n += "__" + e), n + (a ? Object.keys(a).reduce((function(s, r) {
      var c = a[r];
      return c && (s += " " + (typeof c == "boolean" ? n + "--" + r : n + "--" + r + "_" + c)), s;
    }), "") : "");
  };
};
function be(t, i, a) {
  var e, n, s, r, c;
  function o() {
    var m = Date.now() - r;
    m < i && m >= 0 ? e = setTimeout(o, i - m) : (e = null, a || (c = t.apply(s, n), s = n = null));
  }
  i == null && (i = 100);
  var l = function() {
    s = this, n = arguments, r = Date.now();
    var m = a && !e;
    return e || (e = setTimeout(o, i)), m && (c = t.apply(s, n), s = n = null), c;
  };
  return l.clear = function() {
    e && (clearTimeout(e), e = null);
  }, l.flush = function() {
    e && (c = t.apply(s, n), s = n = null, clearTimeout(e), e = null);
  }, l;
}
be.debounce = be;
var xe = be, E = function() {
  return E = Object.assign || function(t) {
    for (var i, a = 1, e = arguments.length; a < e; a++) for (var n in i = arguments[a]) Object.prototype.hasOwnProperty.call(i, n) && (t[n] = i[n]);
    return t;
  }, E.apply(this, arguments);
};
function Aa(t, i) {
  var a, e;
  return t && i ? (a = "" + t + i[0].toUpperCase() + i.slice(1), e = t + "-" + i) : (a = t || i, e = t || i), { name: a, classname: e };
}
function za(t) {
  return /^blob:/.test(t);
}
function Ge(t) {
  return za(t) || (function(i) {
    return /^data:/.test(i);
  })(t);
}
function Ht(t) {
  return !!(t && t.constructor && t.call && t.apply);
}
function lt(t) {
  return t === void 0;
}
function oe(t) {
  return typeof t == "object" && t !== null;
}
function we(t, i, a) {
  var e = {};
  return oe(t) ? (Object.keys(i).forEach((function(n) {
    lt(t[n]) ? e[n] = i[n] : oe(i[n]) ? oe(t[n]) ? e[n] = we(t[n], i[n], a[n]) : e[n] = t[n] ? i[n] : a[n] : i[n] === !0 || i[n] === !1 ? e[n] = !!t[n] : e[n] = t[n];
  })), e) : t ? i : a;
}
function ae(t) {
  var i = Number(t);
  return Number.isNaN(i) ? t : i;
}
function Qe(t) {
  return typeof (t == "number" || /* @__PURE__ */ (function(i) {
    return typeof i == "object" && i !== null;
  })(t) && toString.call(t) == "[object Number]") && !Ca(t);
}
function Ca(t) {
  return t != t;
}
function Ra(t, i) {
  return Math.sqrt(Math.pow(t.x - i.x, 2) + Math.pow(t.y - i.y, 2));
}
var Ft = function(t, i) {
  t === void 0 && (t = {}), i === void 0 && (i = {}), this.type = "manipulateImage", this.move = t, this.scale = i;
}, rc = function(t, i) {
  i === void 0 && (i = {}), this.type = "resize", this.directions = t, this.params = i;
}, Te = function(t) {
  this.type = "move", this.directions = t;
}, cc = (function() {
  function t(i, a, e, n, s) {
    this.type = "drag", this.nativeEvent = i, this.position = e, this.previousPosition = n, this.element = a, this.anchor = s;
  }
  return t.prototype.shift = function() {
    var i = this, a = i.element, e = i.anchor, n = i.position;
    if (a) {
      var s = a.getBoundingClientRect(), r = s.left, c = s.top;
      return { left: n.left - r - e.left, top: n.top - c - e.top };
    }
    return { left: 0, top: 0 };
  }, t;
})(), Ve = { name: "DraggableElement", props: { classname: { type: String } }, beforeMount: function() {
  window.addEventListener("mouseup", this.onMouseUp, { passive: !1 }), window.addEventListener("mousemove", this.onMouseMove, { passive: !1 }), window.addEventListener("touchmove", this.onTouchMove, { passive: !1 }), window.addEventListener("touchend", this.onTouchEnd, { passive: !1 });
}, beforeUnmount: function() {
  window.removeEventListener("mouseup", this.onMouseUp), window.removeEventListener("mousemove", this.onMouseMove), window.removeEventListener("touchmove", this.onTouchMove), window.removeEventListener("touchend", this.onTouchEnd);
}, mounted: function() {
  if (!this.$refs.draggable) throw new Error('You should add ref "draggable" to your root element to use draggable mixin');
  this.touches = [], this.hovered = !1;
}, methods: { onMouseOver: function() {
  this.hovered || (this.hovered = !0, this.$emit("enter"));
}, onMouseLeave: function() {
  this.hovered && !this.touches.length && (this.hovered = !1, this.$emit("leave"));
}, onTouchStart: function(t) {
  t.cancelable && !this.disabled && t.touches.length === 1 && (this.touches = Ot(t.touches), this.hovered || (this.$emit("enter"), this.hovered = !0), t.touches.length && this.initAnchor(this.touches.reduce((function(i, a) {
    return { clientX: i.clientX + a.clientX / t.touches.length, clientY: i.clientY + a.clientY / t.touches.length };
  }), { clientX: 0, clientY: 0 })), t.preventDefault && t.preventDefault(), t.stopPropagation());
}, onTouchEnd: function() {
  this.processEnd();
}, onTouchMove: function(t) {
  this.touches.length && (this.processMove(t, t.touches), t.preventDefault && t.preventDefault(), t.stopPropagation && t.stopPropagation());
}, onMouseDown: function(t) {
  if (!this.disabled) {
    var i = { fake: !0, clientX: t.clientX, clientY: t.clientY };
    this.touches = [i], this.initAnchor(i), t.stopPropagation();
  }
}, onMouseMove: function(t) {
  this.touches.length && (this.processMove(t, [{ fake: !0, clientX: t.clientX, clientY: t.clientY }]), t.preventDefault && t.preventDefault());
}, onMouseUp: function() {
  this.processEnd();
}, initAnchor: function(t) {
  var i = this.$refs.draggable.getBoundingClientRect(), a = i.left, e = i.right, n = i.bottom, s = i.top;
  this.anchor = { left: t.clientX - a, top: t.clientY - s, bottom: n - t.clientY, right: e - t.clientX };
}, processMove: function(t, i) {
  var a = Ot(i);
  if (this.touches.length) {
    if (this.touches.length === 1 && a.length === 1) {
      var e = this.$refs.draggable;
      this.$emit("drag", new cc(t, e, { left: a[0].clientX, top: a[0].clientY }, { left: this.touches[0].clientX, top: this.touches[0].clientY }, this.anchor));
    }
    this.touches = a;
  }
}, processEnd: function() {
  this.touches.length && this.$emit("drag-end"), this.hovered && (this.$emit("leave"), this.hovered = !1), this.touches = [];
} }, emits: ["drag", "drag-end", "leave", "enter"] };
Ve.render = function(t, i, a, e, n, s) {
  return d(), j("div", { ref: "draggable", class: a.classname, onTouchstart: i[1] || (i[1] = function() {
    return s.onTouchStart && s.onTouchStart.apply(s, arguments);
  }), onMousedown: i[2] || (i[2] = function() {
    return s.onMouseDown && s.onMouseDown.apply(s, arguments);
  }), onMouseover: i[3] || (i[3] = function() {
    return s.onMouseOver && s.onMouseOver.apply(s, arguments);
  }), onMouseleave: i[4] || (i[4] = function() {
    return s.onMouseLeave && s.onMouseLeave.apply(s, arguments);
  }) }, [X(t.$slots, "default")], 34);
};
var fe = wt("vue-handler-wrapper"), Ta = { name: "HandlerWrapper", components: { DraggableElement: Ve }, props: { horizontalPosition: { type: String }, verticalPosition: { type: String }, disabled: { type: Boolean, default: !1 } }, computed: { classes: function() {
  var t;
  if (this.horizontalPosition || this.verticalPosition) {
    var i, a = Aa(this.horizontalPosition, this.verticalPosition);
    t = fe((yt(i = {}, a.classname, !0), yt(i, "disabled", this.disabled), i));
  } else t = fe({ disabled: this.disabled });
  return { root: t, draggable: fe("draggable") };
} }, emits: ["leave", "enter", "drag", "drag-end"] };
Ta.render = function(t, i, a, e, n, s) {
  var r = Rt("DraggableElement");
  return d(), j("div", { class: s.classes.root }, [$(r, { class: s.classes.draggable, onDrag: i[1] || (i[1] = function(c) {
    return t.$emit("drag", c);
  }), onDragEnd: i[2] || (i[2] = function(c) {
    return t.$emit("drag-end");
  }), onLeave: i[3] || (i[3] = function(c) {
    return t.$emit("leave");
  }), onEnter: i[4] || (i[4] = function(c) {
    return t.$emit("enter");
  }) }, { default: P((function() {
    return [X(t.$slots, "default")];
  })), _: 3 }, 8, ["class"])], 2);
};
var lc = wt("vue-line-wrapper"), Va = { name: "LineWrapper", components: { DraggableElement: Ve }, props: { position: { type: String, required: !0 }, disabled: { type: Boolean, default: !1 } }, computed: { classname: function() {
  var t;
  return lc((yt(t = {}, this.position, !0), yt(t, "disabled", this.disabled), t));
} }, emits: ["leave", "enter", "drag", "drag-end"] };
Va.render = function(t, i, a, e, n, s) {
  var r = Rt("DraggableElement");
  return d(), j(r, { class: s.classname, onDrag: i[1] || (i[1] = function(c) {
    return t.$emit("drag", c);
  }), onDragEnd: i[2] || (i[2] = function(c) {
    return t.$emit("drag-end");
  }), onLeave: i[3] || (i[3] = function(c) {
    return t.$emit("leave");
  }), onEnter: i[4] || (i[4] = function(c) {
    return t.$emit("enter");
  }) }, { default: P((function() {
    return [X(t.$slots, "default")];
  })), _: 3 }, 8, ["class"]);
};
var St = ["left", "right", "top", "bottom"], dc = ["left", "right"], uc = ["top", "bottom"], hc = ["left", "top"], mc = ["fill-area", "fit-area", "stencil", "none"], Je = { left: 0, top: 0, width: 0, height: 0 };
function _e(t, i, a) {
  return !(a = a || ["width", "height", "left", "top"]).some((function(e) {
    return t[e] !== i[e];
  }));
}
function At(t) {
  return { left: t.left, top: t.top, right: t.left + t.width, bottom: t.top + t.height };
}
function Wt(t, i) {
  return { left: t.left - i.left, top: t.top - i.top };
}
function dt(t) {
  return { left: t.left + t.width / 2, top: t.top + t.height / 2 };
}
function qt(t, i) {
  var a = { left: 0, top: 0, right: 0, bottom: 0 };
  return St.forEach((function(e) {
    var n = i[e], s = At(t)[e];
    a[e] = n !== void 0 && s !== void 0 ? e === "left" || e === "top" ? Math.max(0, n - s) : Math.max(0, s - n) : 0;
  })), a;
}
function Mt(t, i) {
  return { left: t.left - i.left, top: t.top - i.top, width: t.width + i.left + i.right, height: t.height + i.top + i.bottom };
}
function le(t) {
  return { left: -t.left, top: -t.top };
}
function pt(t, i) {
  return E(E({}, t), { left: t.left + i.left, top: t.top + i.top });
}
function bt(t, i, a, e) {
  if (i !== 1) {
    if (a) {
      var n = dt(t);
      return { width: t.width * i, height: t.height * i, left: t.left + t.width * (1 - i) / 2 + (a.left - n.left) * (1 - i), top: t.top + t.height * (1 - i) / 2 + (a.top - n.top) * (1 - i) };
    }
    return { width: t.width * i, height: t.height * i, left: t.left + t.width * (1 - i) / 2, top: t.top + t.height * (1 - i) / 2 };
  }
  return t;
}
function Q(t) {
  return t.width / t.height;
}
function Ut(t, i) {
  return Math.min(i.right !== void 0 && i.left !== void 0 ? (i.right - i.left) / t.width : 1 / 0, i.bottom !== void 0 && i.top !== void 0 ? (i.bottom - i.top) / t.height : 1 / 0);
}
function Nt(t, i) {
  var a = { left: 0, top: 0 }, e = qt(t, i);
  return e.left && e.left > 0 ? a.left = e.left : e.right && e.right > 0 && (a.left = -e.right), e.top && e.top > 0 ? a.top = e.top : e.bottom && e.bottom > 0 && (a.top = -e.bottom), a;
}
function pe(t, i) {
  var a;
  return i.minimum && t < i.minimum ? a = i.minimum : i.maximum && t > i.maximum && (a = i.maximum), a;
}
function Da(t, i) {
  var a = Q(t), e = Q(i);
  return i.width < 1 / 0 && i.height < 1 / 0 ? a > e ? { width: i.width, height: i.width / a } : { width: i.height * a, height: i.height } : i.width < 1 / 0 ? { width: i.width, height: i.width / a } : i.height < 1 / 0 ? { width: i.height * a, height: i.height } : t;
}
function Ea(t, i) {
  var a = i * Math.PI / 180;
  return { width: Math.abs(t.width * Math.cos(a)) + Math.abs(t.height * Math.sin(a)), height: Math.abs(t.width * Math.sin(a)) + Math.abs(t.height * Math.cos(a)) };
}
function Dt(t, i) {
  var a = i * Math.PI / 180;
  return { left: t.left * Math.cos(a) - t.top * Math.sin(a), top: t.left * Math.sin(a) + t.top * Math.cos(a) };
}
function de(t, i) {
  var a = qt(ut(t, i), i);
  return a.left + a.right + a.top + a.bottom ? a.left + a.right > a.top + a.bottom ? Math.min((t.width + a.left + a.right) / t.width, Ut(t, i)) : Math.min((t.height + a.top + a.bottom) / t.height, Ut(t, i)) : 1;
}
function ut(t, i, a) {
  a === void 0 && (a = !1);
  var e = Nt(t, i);
  return pt(t, a ? le(e) : e);
}
function ke(t) {
  return { width: t.right !== void 0 && t.left !== void 0 ? t.right - t.left : 1 / 0, height: t.bottom !== void 0 && t.top !== void 0 ? t.bottom - t.top : 1 / 0 };
}
function fc(t, i) {
  return E(E({}, t), { minWidth: Math.min(i.width, t.minWidth), minHeight: Math.min(i.height, t.minHeight), maxWidth: Math.min(i.width, t.maxWidth), maxHeight: Math.min(i.height, t.maxHeight) });
}
function ja(t, i, a) {
  a === void 0 && (a = !0);
  var e = {};
  return St.forEach((function(n) {
    var s = t[n], r = i[n];
    s !== void 0 && r !== void 0 ? e[n] = n === "left" || n === "top" ? a ? Math.max(s, r) : Math.min(s, r) : a ? Math.min(s, r) : Math.max(s, r) : r !== void 0 ? e[n] = r : s !== void 0 && (e[n] = s);
  })), e;
}
function ue(t, i) {
  return ja(t, i, !0);
}
function ta(t) {
  var i = t.size, a = t.aspectRatio, e = t.ignoreMinimum, n = t.sizeRestrictions;
  return !!((i.correctRatio || Q(i) >= a.minimum && Q(i) <= a.maximum) && i.height <= n.maxHeight && i.width <= n.maxWidth && i.width && i.height && (e || i.height >= n.minHeight && i.width >= n.minWidth));
}
function ea(t, i) {
  return Math.pow(t.width - i.width, 2) + Math.pow(t.height - i.height, 2);
}
function Ct(t) {
  var i = t.width, a = t.height, e = t.sizeRestrictions, n = { minimum: t.aspectRatio && t.aspectRatio.minimum || 0, maximum: t.aspectRatio && t.aspectRatio.maximum || 1 / 0 }, s = { width: Math.max(e.minWidth, Math.min(e.maxWidth, i)), height: Math.max(e.minHeight, Math.min(e.maxHeight, a)) };
  function r(l, m) {
    return m === void 0 && (m = !1), l.reduce((function(f, v) {
      return ta({ size: v, aspectRatio: n, sizeRestrictions: e, ignoreMinimum: m }) && (!f || ea(v, { width: i, height: a }) < ea(f, { width: i, height: a })) ? v : f;
    }), null);
  }
  var c = [];
  n && [n.minimum, n.maximum].forEach((function(l) {
    l && c.push({ width: s.width, height: s.width / l, correctRatio: !0 }, { width: s.height * l, height: s.height, correctRatio: !0 });
  })), ta({ size: s, aspectRatio: n, sizeRestrictions: e }) && c.push(s);
  var o = r(c) || r(c, !0);
  return o && { width: o.width, height: o.height };
}
function $e(t) {
  var i = t.event, a = t.coordinates, e = t.positionRestrictions, n = e === void 0 ? {} : e, s = pt(a, i.directions);
  return pt(s, Nt(s, n));
}
function pc(t) {
  var i = t.coordinates, a = t.transform, e = t.imageSize, n = t.sizeRestrictions, s = t.positionRestrictions, r = t.aspectRatio, c = t.visibleArea, o = function(m, f) {
    return $e({ coordinates: m, positionRestrictions: s, event: new Te({ left: f.left - m.left, top: f.top - m.top }) });
  }, l = E({}, i);
  return (Array.isArray(a) ? a : [a]).forEach((function(m) {
    var f = {};
    lt((f = typeof m == "function" ? m({ coordinates: l, imageSize: e, visibleArea: c }) : m).width) && lt(f.height) || (l = (function(v, M) {
      var C = E(E(E({}, v), Ct({ width: M.width, height: M.height, sizeRestrictions: n, aspectRatio: r })), { left: 0, top: 0 });
      return o(C, { left: v.left, top: v.top });
    })(l, E(E({}, l), f))), lt(f.left) && lt(f.top) || (l = o(l, E(E({}, l), f)));
  })), l;
}
function vc(t) {
  t.event;
  var i = t.getAreaRestrictions, a = t.boundaries, e = t.coordinates, n = t.visibleArea;
  t.aspectRatio;
  var s = t.stencilSize, r = t.sizeRestrictions, c = t.positionRestrictions;
  t.stencilReference;
  var o, l, m, f = E({}, e), v = E({}, n), M = E({}, s);
  o = Q(M), l = Q(f), m === void 0 && (m = 1e-3), (o === 0 || l === 0 ? Math.abs(l - o) < m : Math.abs(l / o) < 1 + m && Math.abs(l / o) > 1 - m) || (f = E(E({}, f), Ct({ sizeRestrictions: r, width: f.width, height: f.height, aspectRatio: { minimum: Q(M), maximum: Q(M) } })));
  var C = de(v = bt(v, f.width * a.width / (v.width * M.width)), i({ visibleArea: v, type: "resize" }));
  return C !== 1 && (v = bt(v, C), f = bt(f, C)), v = ut(v = pt(v, Wt(dt(f), dt(v))), i({ visibleArea: v, type: "move" })), { coordinates: f = ut(f, ue(At(v), c)), visibleArea: v };
}
function gc(t) {
  var i = t.event, a = t.getAreaRestrictions, e = t.boundaries, n = t.coordinates, s = t.visibleArea;
  t.aspectRatio, t.stencilSize, t.sizeRestrictions;
  var r = t.positionRestrictions;
  t.stencilReference;
  var c = E({}, n), o = E({}, s);
  if (n && s && i.type !== "manipulateImage") {
    var l = { width: 0, height: 0 };
    o.width, e.width, Q(e) > Q(c) ? (l.height = 0.8 * e.height, l.width = l.height * Q(c)) : (l.width = 0.8 * e.width, l.height = l.width * Q(c));
    var m = de(o = bt(o, c.width * e.width / (o.width * l.width)), a({ visibleArea: o, type: "resize" }));
    o = bt(o, m), m !== 1 && (l.height /= m, l.width /= m), o = ut(o = pt(o, Wt(dt(c), dt(o))), a({ visibleArea: o, type: "move" })), c = ut(c, ue(At(o), r));
  }
  return { coordinates: c, visibleArea: o };
}
function yc(t) {
  var i = t.event, a = t.coordinates, e = t.visibleArea, n = t.getAreaRestrictions, s = E({}, e), r = E({}, a);
  if (i.type === "setCoordinates") {
    var c = Math.max(0, r.width - s.width), o = Math.max(0, r.height - s.height);
    c > o ? s = bt(s, Math.min(r.width / s.width, Ut(s, n({ visibleArea: s, type: "resize" })))) : o > c && (s = bt(s, Math.min(r.height / s.height, Ut(s, n({ visibleArea: s, type: "resize" }))))), s = ut(s = pt(s, le(Nt(r, At(s)))), n({ visibleArea: s, type: "move" }));
  }
  return { visibleArea: s, coordinates: r };
}
function bc(t) {
  var i = t.imageSize, a = t.visibleArea, e = t.coordinates, n = a || i;
  return { left: (a ? a.left : 0) + n.width / 2 - e.width / 2, top: (a ? a.top : 0) + n.height / 2 - e.height / 2 };
}
function xc(t) {
  var i = t.imageSize, a = t.visibleArea, e = t.aspectRatio, n = t.sizeRestrictions, s = a || i, r = Math.min(e.maximum || 1 / 0, Math.max(e.minimum || 0, Q(s))), c = s.width < s.height ? { width: 0.8 * s.width, height: 0.8 * s.width / r } : { height: 0.8 * s.height, width: 0.8 * s.height * r };
  return Ct(E(E({}, c), { aspectRatio: e, sizeRestrictions: n }));
}
function wc(t) {
  var i, a, e = t.imageSize, n = t.visibleArea, s = t.boundaries, r = t.aspectRatio, c = t.sizeRestrictions, o = t.stencilSize, l = n || e;
  return Q(l) > Q(s) ? a = (i = o.height * l.height / s.height) * Q(o) : i = (a = o.width * l.width / s.width) / Q(o), Ct({ width: a, height: i, aspectRatio: r, sizeRestrictions: c });
}
function kc(t) {
  var i = t.getAreaRestrictions, a = t.coordinates, e = t.imageSize, n = Q(t.boundaries);
  if (a) {
    var s = { height: Math.max(a.height, e.height), width: Math.max(a.width, e.width) }, r = Da({ width: Q(s) > n ? s.width : s.height * n, height: Q(s) > n ? s.width / n : s.height }, ke(i())), c = { left: a.left + a.width / 2 - r.width / 2, top: a.top + a.height / 2 - r.height / 2, width: r.width, height: r.height }, o = qt(a, At(E({ left: 0, top: 0 }, e))), l = {};
    return !o.left && !o.right && c.width <= e.width && (l.left = 0, l.right = e.width), !o.top && !o.bottom && c.height <= e.height && (l.top = 0, l.bottom = e.height), ut(c, l);
  }
  var m = Q(e);
  return r = { height: m > n ? e.height : e.width / n, width: m > n ? e.height * n : e.width }, { left: e.width / 2 - r.width / 2, top: e.height / 2 - r.height / 2, width: r.width, height: r.height };
}
function ie(t, i) {
  return ja(t, At(i));
}
function $c(t) {
  var i = t.event, a = t.coordinates, e = t.visibleArea, n = t.sizeRestrictions, s = t.getAreaRestrictions, r = t.positionRestrictions, c = t.adjustStencil, o = i.scale, l = i.move, m = E({}, e), f = E({}, a), v = 1, M = 1, C = o.factor && Math.abs(o.factor - 1) > 1e-3;
  m = pt(m, { left: l.left || 0, top: l.top || 0 });
  var V = { stencil: { minimum: Math.max(n.minWidth ? n.minWidth / f.width : 0, n.minHeight ? n.minHeight / f.height : 0), maximum: Math.min(n.maxWidth ? n.maxWidth / f.width : 1 / 0, n.maxHeight ? n.maxHeight / f.height : 1 / 0, Ut(f, r)) }, area: { maximum: Ut(m, s({ visibleArea: m, type: "resize" })) } };
  o.factor && C && (o.factor < 1 ? (M = Math.max(o.factor, V.stencil.minimum)) > 1 && (M = 1) : o.factor > 1 && (M = Math.min(o.factor, Math.min(V.area.maximum, V.stencil.maximum))) < 1 && (M = 1)), M && (m = bt(m, M, o.center));
  var N = a.left - e.left, et = e.width + e.left - (a.width + a.left), U = a.top - e.top, H = e.height + e.top - (a.height + a.top);
  return m = ut(m = pt(m, Nt(m, { left: r.left !== void 0 ? r.left - N * M : void 0, top: r.top !== void 0 ? r.top - U * M : void 0, bottom: r.bottom !== void 0 ? r.bottom + H * M : void 0, right: r.right !== void 0 ? r.right + et * M : void 0 })), s({ visibleArea: m, type: "move" })), f.width = f.width * M, f.height = f.height * M, f.left = m.left + N * M, f.top = m.top + U * M, f = ut(f, ue(At(m), r)), o.factor && C && c && (o.factor > 1 ? v = Math.min(V.area.maximum, o.factor) / M : o.factor < 1 && (v = Math.max(f.height / m.height, f.width / m.width, o.factor / M)), v !== 1 && (m = pt(m = ut(m = bt(m, v, o.factor > 1 ? o.center : dt(f)), s({ visibleArea: m, type: "move" })), le(Nt(f, At(m)))))), { coordinates: f, visibleArea: m };
}
function Mc(t) {
  var i = t.aspectRatio, a = t.getAreaRestrictions, e = t.coordinates, n = t.visibleArea, s = t.sizeRestrictions, r = t.positionRestrictions, c = t.imageSize, o = t.previousImageSize, l = t.angle, m = E({}, e), f = E({}, n), v = Dt(dt(E({ left: 0, top: 0 }, o)), l);
  return (m = E(E({}, Ct({ sizeRestrictions: s, aspectRatio: i, width: m.width, height: m.height })), Dt(dt(m), l))).left -= v.left - c.width / 2 + m.width / 2, m.top -= v.top - c.height / 2 + m.height / 2, f = bt(f, de(f, a({ visibleArea: f, type: "resize" }))), { coordinates: m = ut(m, r), visibleArea: f = ut(f = pt(f, Wt(dt(m), dt(e))), a({ visibleArea: f, type: "move" })) };
}
function Sc(t) {
  var i = t.flip, a = t.previousFlip, e = t.rotate, n = t.getAreaRestrictions, s = t.coordinates, r = t.visibleArea, c = t.imageSize, o = E({}, s), l = E({}, r), m = a.horizontal !== i.horizontal, f = a.vertical !== i.vertical;
  if (m || f) {
    var v = Dt({ left: c.width / 2, top: c.height / 2 }, -e), M = Dt(dt(o), -e), C = Dt({ left: m ? v.left - (M.left - v.left) : M.left, top: f ? v.top - (M.top - v.top) : M.top }, e);
    o = pt(o, Wt(C, dt(o))), M = Dt(dt(l), -e), l = ut(l = pt(l, Wt(C = Dt({ left: m ? v.left - (M.left - v.left) : M.left, top: f ? v.top - (M.top - v.top) : M.top }, e), dt(l))), n({ visibleArea: l, type: "move" }));
  }
  return { coordinates: o, visibleArea: l };
}
function aa(t) {
  var i = t.directions, a = t.coordinates, e = t.positionRestrictions, n = e === void 0 ? {} : e, s = t.sizeRestrictions, r = t.preserveRatio, c = t.compensate, o = E({}, i), l = Mt(a, o).width, m = Mt(a, o).height;
  l < 0 && (o.left < 0 && o.right < 0 ? (o.left = -(a.width - s.minWidth) / (o.left / o.right), o.right = -(a.width - s.minWidth) / (o.right / o.left)) : o.left < 0 ? o.left = -(a.width - s.minWidth) : o.right < 0 && (o.right = -(a.width - s.minWidth))), m < 0 && (o.top < 0 && o.bottom < 0 ? (o.top = -(a.height - s.minHeight) / (o.top / o.bottom), o.bottom = -(a.height - s.minHeight) / (o.bottom / o.top)) : o.top < 0 ? o.top = -(a.height - s.minHeight) : o.bottom < 0 && (o.bottom = -(a.height - s.minHeight)));
  var f = qt(Mt(a, o), n);
  c && (f.left && f.left > 0 && f.right === 0 ? (o.right += f.left, o.left -= f.left) : f.right && f.right > 0 && f.left === 0 && (o.left += f.right, o.right -= f.right), f.top && f.top > 0 && f.bottom === 0 ? (o.bottom += f.top, o.top -= f.top) : f.bottom && f.bottom > 0 && f.top === 0 && (o.top += f.bottom, o.bottom -= f.bottom), f = qt(Mt(a, o), n));
  var v = { width: 1 / 0, height: 1 / 0, left: 1 / 0, right: 1 / 0, top: 1 / 0, bottom: 1 / 0 };
  if (St.forEach((function(V) {
    var N = f[V];
    N && o[V] && (v[V] = Math.max(0, 1 - N / o[V]));
  })), r) {
    var M = Math.min.apply(null, St.map((function(V) {
      return v[V];
    })));
    M !== 1 / 0 && St.forEach((function(V) {
      o[V] *= M;
    }));
  } else St.forEach((function(V) {
    v[V] !== 1 / 0 && (o[V] *= v[V]);
  }));
  if (l = Mt(a, o).width, m = Mt(a, o).height, o.right + o.left && (l > s.maxWidth ? v.width = (s.maxWidth - a.width) / (o.right + o.left) : l < s.minWidth && (v.width = (s.minWidth - a.width) / (o.right + o.left))), o.bottom + o.top && (m > s.maxHeight ? v.height = (s.maxHeight - a.height) / (o.bottom + o.top) : m < s.minHeight && (v.height = (s.minHeight - a.height) / (o.bottom + o.top))), r) {
    var C = Math.min(v.width, v.height);
    C !== 1 / 0 && St.forEach((function(V) {
      o[V] *= C;
    }));
  } else v.width !== 1 / 0 && dc.forEach((function(V) {
    o[V] *= v.width;
  })), v.height !== 1 / 0 && uc.forEach((function(V) {
    o[V] *= v.height;
  }));
  return o;
}
function se(t, i, a) {
  return i == 0 && a == 0 ? t / 2 : i == 0 ? 0 : a == 0 ? t : t * Math.abs(i / (i + a));
}
var Ac = wt("vue-simple-handler"), zc = wt("vue-simple-handler-wrapper"), De = { name: "SimpleHandler", components: { HandlerWrapper: Ta }, props: { defaultClass: { type: String }, hoverClass: { type: String }, wrapperClass: { type: String }, horizontalPosition: { type: String }, verticalPosition: { type: String }, disabled: { type: Boolean, default: !1 } }, data: function() {
  return { hover: !1 };
}, computed: { classes: function() {
  var t, i = (yt(t = {}, this.horizontalPosition, !!this.horizontalPosition), yt(t, this.verticalPosition, !!this.verticalPosition), yt(t, "".concat(this.horizontalPosition, "-").concat(this.verticalPosition), !!(this.verticalPosition && this.horizontalPosition)), yt(t, "hover", this.hover), t);
  return { default: ct(Ac(i), this.defaultClass, this.hover && this.hoverClass), wrapper: ct(zc(i), this.wrapperClass) };
} }, methods: { onDrag: function(t) {
  this.$emit("drag", t);
}, onEnter: function() {
  this.hover = !0;
}, onLeave: function() {
  this.hover = !1;
}, onDragEnd: function() {
  this.$emit("drag-end");
} }, emits: ["drag", "drag-end"] };
De.render = function(t, i, a, e, n, s) {
  var r = Rt("HandlerWrapper");
  return d(), j(r, { class: s.classes.wrapper, "vertical-position": a.verticalPosition, "horizontal-position": a.horizontalPosition, disabled: a.disabled, onDrag: s.onDrag, onDragEnd: s.onDragEnd, onEnter: s.onEnter, onLeave: s.onLeave }, { default: P((function() {
    return [$("div", { class: s.classes.default }, null, 2)];
  })), _: 1 }, 8, ["class", "vertical-position", "horizontal-position", "disabled", "onDrag", "onDragEnd", "onEnter", "onLeave"]);
};
var Cc = wt("vue-simple-line"), Rc = wt("vue-simple-line-wrapper"), Ee = { name: "SimpleLine", components: { LineWrapper: Va }, props: { defaultClass: { type: String }, hoverClass: { type: String }, wrapperClass: { type: String }, position: { type: String }, disabled: { type: Boolean, default: !1 } }, data: function() {
  return { hover: !1 };
}, computed: { classes: function() {
  return { root: ct(Cc(yt({}, this.position, !0)), this.defaultClass, this.hover && this.hoverClass), wrapper: ct(Rc(yt({}, this.position, !0)), this.wrapperClass) };
} }, methods: { onDrag: function(t) {
  this.$emit("drag", t);
}, onEnter: function() {
  this.hover = !0;
}, onLeave: function() {
  this.hover = !1;
}, onDragEnd: function() {
  this.$emit("drag-end");
} }, emits: ["drag", "drag-end"] };
Ee.render = function(t, i, a, e, n, s) {
  var r = Rt("LineWrapper");
  return d(), j(r, { class: s.classes.wrapper, position: a.position, disabled: a.disabled, onDrag: s.onDrag, onDragEnd: s.onDragEnd, onEnter: s.onEnter, onLeave: s.onLeave }, { default: P((function() {
    return [$("div", { class: s.classes.root }, null, 2)];
  })), _: 1 }, 8, ["class", "position", "disabled", "onDrag", "onDragEnd", "onEnter", "onLeave"]);
};
var ve = wt("vue-bounding-box"), Tc = ["east", "west", null], Vc = ["south", "north", null], Ia = { name: "BoundingBox", props: { width: { type: Number }, height: { type: Number }, transitions: { type: Object }, handlers: { type: Object, default: function() {
  return { eastNorth: !0, north: !0, westNorth: !0, west: !0, westSouth: !0, south: !0, eastSouth: !0, east: !0 };
} }, handlersComponent: { type: [Object, String], default: function() {
  return De;
} }, handlersClasses: { type: Object, default: function() {
  return {};
} }, handlersWrappersClasses: { type: Object, default: function() {
  return {};
} }, lines: { type: Object, default: function() {
  return { west: !0, north: !0, east: !0, south: !0 };
} }, linesComponent: { type: [Object, String], default: function() {
  return Ee;
} }, linesClasses: { type: Object, default: function() {
  return {};
} }, linesWrappersClasses: { type: Object, default: function() {
  return {};
} }, resizable: { type: Boolean, default: !0 } }, data: function() {
  var t = [];
  return Tc.forEach((function(i) {
    Vc.forEach((function(a) {
      if (i !== a) {
        var e = Aa(i, a), n = e.name, s = e.classname;
        t.push({ name: n, classname: s, verticalDirection: a, horizontalDirection: i });
      }
    }));
  })), { points: t };
}, computed: { style: function() {
  var t = {};
  return this.width && this.height && (t.width = "".concat(this.width, "px"), t.height = "".concat(this.height, "px"), this.transitions && this.transitions.enabled && (t.transition = "".concat(this.transitions.time, "ms ").concat(this.transitions.timingFunction))), t;
}, classes: function() {
  var t = this.handlersClasses, i = this.handlersWrappersClasses, a = this.linesClasses, e = this.linesWrappersClasses;
  return { root: ve(), handlers: t, handlersWrappers: i, lines: a, linesWrappers: e };
}, lineNodes: function() {
  var t = this, i = [];
  return this.points.forEach((function(a) {
    a.horizontalDirection && a.verticalDirection || !t.lines[a.name] || i.push({ name: a.name, component: t.linesComponent, class: ct(t.classes.lines.default, t.classes.lines[a.name], !t.resizable && t.classes.lines.disabled), wrapperClass: ct(t.classes.linesWrappers.default, t.classes.linesWrappers[a.name], !t.resizable && t.classes.linesWrappers.disabled), hoverClass: t.classes.lines.hover, verticalDirection: a.verticalDirection, horizontalDirection: a.horizontalDirection, disabled: !t.resizable });
  })), i;
}, handlerNodes: function() {
  var t = this, i = [], a = this.width, e = this.height;
  return this.points.forEach((function(n) {
    if (t.handlers[n.name]) {
      var s = { name: n.name, component: t.handlersComponent, class: ct(t.classes.handlers.default, t.classes.handlers[n.name]), wrapperClass: ct(t.classes.handlersWrappers.default, t.classes.handlersWrappers[n.name]), hoverClass: t.classes.handlers.hover, verticalDirection: n.verticalDirection, horizontalDirection: n.horizontalDirection, disabled: !t.resizable };
      if (a && e) {
        var r = n.horizontalDirection, c = n.verticalDirection, o = r === "east" ? a : r === "west" ? 0 : a / 2, l = c === "south" ? e : c === "north" ? 0 : e / 2;
        s.wrapperClass = ve("handler"), s.wrapperStyle = { transform: "translate(".concat(o, "px, ").concat(l, "px)") }, t.transitions && t.transitions.enabled && (s.wrapperStyle.transition = "".concat(t.transitions.time, "ms ").concat(t.transitions.timingFunction));
      } else s.wrapperClass = ve("handler", yt({}, n.classname, !0));
      i.push(s);
    }
  })), i;
} }, beforeMount: function() {
  window.addEventListener("mouseup", this.onMouseUp, { passive: !1 }), window.addEventListener("mousemove", this.onMouseMove, { passive: !1 }), window.addEventListener("touchmove", this.onTouchMove, { passive: !1 }), window.addEventListener("touchend", this.onTouchEnd, { passive: !1 });
}, beforeUnmount: function() {
  window.removeEventListener("mouseup", this.onMouseUp), window.removeEventListener("mousemove", this.onMouseMove), window.removeEventListener("touchmove", this.onTouchMove), window.removeEventListener("touchend", this.onTouchEnd);
}, mounted: function() {
  this.touches = [];
}, methods: { onEnd: function() {
  this.$emit("resize-end");
}, onHandlerDrag: function(t, i, a) {
  var e, n = t.shift(), s = n.left, r = n.top, c = { left: 0, right: 0, top: 0, bottom: 0 };
  i === "west" ? c.left -= s : i === "east" && (c.right += s), a === "north" ? c.top -= r : a === "south" && (c.bottom += r), !a && i ? e = "width" : a && !i && (e = "height"), this.resizable && this.$emit("resize", new rc(c, { allowedDirections: { left: i === "west" || !i, right: i === "east" || !i, bottom: a === "south" || !a, top: a === "north" || !a }, preserveAspectRatio: t.nativeEvent && t.nativeEvent.shiftKey, respectDirection: e }));
} }, emits: ["resize", "resize-end"] };
Ia.render = function(t, i, a, e, n, s) {
  return d(), j("div", { ref: "box", class: s.classes.root, style: s.style }, [X(t.$slots, "default"), $("div", null, [(d(!0), j(Y, null, K(s.lineNodes, (function(r) {
    return d(), j(Bt(r.component), { key: r.name, "default-class": r.class, "hover-class": r.hoverClass, "wrapper-class": r.wrapperClass, position: r.name, disabled: r.disabled, onDrag: function(c) {
      return s.onHandlerDrag(c, r.horizontalDirection, r.verticalDirection);
    }, onDragEnd: i[1] || (i[1] = function(c) {
      return s.onEnd();
    }) }, null, 8, ["default-class", "hover-class", "wrapper-class", "position", "disabled", "onDrag"]);
  })), 128))]), (d(!0), j(Y, null, K(s.handlerNodes, (function(r) {
    return d(), j("div", { key: r.name, style: r.wrapperStyle, class: r.wrapperClass }, [(d(), j(Bt(r.component), { "default-class": r.class, "hover-class": r.hoverClass, "wrapper-class": r.wrapperClass, "horizontal-position": r.horizontalDirection, "vertical-position": r.verticalDirection, disabled: r.disabled, onDrag: function(c) {
      return s.onHandlerDrag(c, r.horizontalDirection, r.verticalDirection);
    }, onDragEnd: i[2] || (i[2] = function(c) {
      return s.onEnd();
    }) }, null, 8, ["default-class", "hover-class", "wrapper-class", "horizontal-position", "vertical-position", "disabled", "onDrag"]))], 6);
  })), 128))], 6);
};
var Dc = wt("vue-draggable-area"), Ba = { name: "DraggableArea", props: { movable: { type: Boolean, default: !0 }, activationDistance: { type: Number, default: 20 } }, computed: { classnames: function() {
  return { default: Dc() };
} }, beforeMount: function() {
  window.addEventListener("mouseup", this.onMouseUp, { passive: !1 }), window.addEventListener("mousemove", this.onMouseMove, { passive: !1 }), window.addEventListener("touchmove", this.onTouchMove, { passive: !1 }), window.addEventListener("touchend", this.onTouchEnd, { passive: !1 });
}, beforeUnmount: function() {
  window.removeEventListener("mouseup", this.onMouseUp), window.removeEventListener("mousemove", this.onMouseMove), window.removeEventListener("touchmove", this.onTouchMove), window.removeEventListener("touchend", this.onTouchEnd);
}, mounted: function() {
  this.touches = [], this.touchStarted = !1;
}, methods: { onTouchStart: function(t) {
  if (t.cancelable) {
    var i = this.movable && t.touches.length === 1;
    i && (this.touches = Ot(t.touches)), (this.touchStarted || i) && (t.preventDefault(), t.stopPropagation());
  }
}, onTouchEnd: function() {
  this.touchStarted = !1, this.processEnd();
}, onTouchMove: function(t) {
  this.touches.length >= 1 && (this.touchStarted ? (this.processMove(t, t.touches), t.preventDefault(), t.stopPropagation()) : Ra({ x: this.touches[0].clientX, y: this.touches[0].clientY }, { x: t.touches[0].clientX, y: t.touches[0].clientY }) > this.activationDistance && (this.initAnchor({ clientX: t.touches[0].clientX, clientY: t.touches[0].clientY }), this.touchStarted = !0));
}, onMouseDown: function(t) {
  if (this.movable && t.button === 0) {
    var i = { fake: !0, clientX: t.clientX, clientY: t.clientY };
    this.touches = [i], this.initAnchor(i), t.stopPropagation();
  }
}, onMouseMove: function(t) {
  this.touches.length && (this.processMove(t, [{ fake: !0, clientX: t.clientX, clientY: t.clientY }]), t.preventDefault && t.cancelable && t.preventDefault(), t.stopPropagation());
}, onMouseUp: function() {
  this.processEnd();
}, initAnchor: function(t) {
  var i = this.$refs.container.getBoundingClientRect(), a = i.left, e = i.top;
  this.anchor = { x: t.clientX - a, y: t.clientY - e };
}, processMove: function(t, i) {
  var a = Ot(i);
  if (this.touches.length) {
    var e = this.$refs.container.getBoundingClientRect(), n = e.left, s = e.top;
    this.touches.length === 1 && a.length === 1 && this.$emit("move", new Te({ left: a[0].clientX - (n + this.anchor.x), top: a[0].clientY - (s + this.anchor.y) }));
  }
}, processEnd: function() {
  this.touches.length && this.$emit("move-end"), this.touches = [];
} }, emits: ["move", "move-end"] };
Ba.render = function(t, i, a, e, n, s) {
  return d(), j("div", { ref: "container", onTouchstart: i[1] || (i[1] = function() {
    return s.onTouchStart && s.onTouchStart.apply(s, arguments);
  }), onMousedown: i[2] || (i[2] = function() {
    return s.onMouseDown && s.onMouseDown.apply(s, arguments);
  }) }, [X(t.$slots, "default")], 544);
};
function ge(t) {
  var i, a;
  return { rotate: t.rotate || 0, flip: { horizontal: ((i = t?.flip) === null || i === void 0 ? void 0 : i.horizontal) || !1, vertical: ((a = t?.flip) === null || a === void 0 ? void 0 : a.vertical) || !1 } };
}
function Ec(t) {
  return new Promise((function(i, a) {
    try {
      if (t) if (/^data:/i.test(t)) i((function(o) {
        o = o.replace(/^data:([^;]+);base64,/gim, "");
        for (var l = atob(o), m = l.length, f = new ArrayBuffer(m), v = new Uint8Array(f), M = 0; M < m; M++) v[M] = l.charCodeAt(M);
        return f;
      })(t));
      else if (/^blob:/i.test(t)) {
        var e = new FileReader();
        e.onload = function(o) {
          i(o.target.result);
        }, s = t, r = function(o) {
          e.readAsArrayBuffer(o);
        }, (c = new XMLHttpRequest()).open("GET", s, !0), c.responseType = "blob", c.onload = function() {
          this.status != 200 && this.status !== 0 || r(this.response);
        }, c.send();
      } else {
        var n = new XMLHttpRequest();
        n.onreadystatechange = function() {
          n.readyState === 4 && (n.status === 200 || n.status === 0 ? i(n.response) : a("Warning: could not load an image to parse its orientation"), n = null);
        }, n.onprogress = function() {
          n.getResponseHeader("content-type") !== "image/jpeg" && n.abort();
        }, n.withCredentials = !1, n.open("GET", t, !0), n.responseType = "arraybuffer", n.send(null);
      }
      else a("Error: the image is empty");
    } catch (o) {
      a(o);
    }
    var s, r, c;
  }));
}
function Oa(t) {
  var i = t.rotate, a = t.flip, e = t.scaleX, n = t.scaleY, s = "";
  return s += " rotate(" + i + "deg) ", s += " scaleX(" + e * (a.horizontal ? -1 : 1) + ") ", s += " scaleY(" + n * (a.vertical ? -1 : 1) + ") ";
}
function jc(t) {
  try {
    var i, a = new DataView(t), e = void 0, n = void 0, s = void 0, r = void 0;
    if (a.getUint8(0) === 255 && a.getUint8(1) === 216) for (var c = a.byteLength, o = 2; o + 1 < c; ) {
      if (a.getUint8(o) === 255 && a.getUint8(o + 1) === 225) {
        s = o;
        break;
      }
      o++;
    }
    if (s && (e = s + 10, (function(M, C, V) {
      var N, et = "";
      for (N = C, V += C; N < V; N++) et += String.fromCharCode(M.getUint8(N));
      return et;
    })(a, s + 4, 4) === "Exif")) {
      var l = a.getUint16(e);
      if (((n = l === 18761) || l === 19789) && a.getUint16(e + 2, n) === 42) {
        var m = a.getUint32(e + 4, n);
        m >= 8 && (r = e + m);
      }
    }
    if (r) {
      for (var f = a.getUint16(r, n), v = 0; v < f; v++)
        if (o = r + 12 * v + 2, a.getUint16(o, n) === 274) {
          o += 8, i = a.getUint16(o, n), a.setUint16(o, 1, n);
          break;
        }
    }
    return i;
  } catch {
    return null;
  }
}
function ia(t, i) {
  var a = i.getBoundingClientRect(), e = a.left, n = a.top, s = { left: 0, top: 0 }, r = 0;
  return t.forEach((function(c) {
    s.left += (c.clientX - e) / t.length, s.top += (c.clientY - n) / t.length;
  })), t.forEach((function(c) {
    r += Ra({ x: s.left, y: s.top }, { x: c.clientX - e, y: c.clientY - n });
  })), { centerMass: s, spread: r, count: t.length };
}
var Pa = { props: { touchMove: { type: Boolean, required: !0 }, mouseMove: { type: Boolean, required: !0 }, touchResize: { type: Boolean, required: !0 }, wheelResize: { type: [Boolean, Object], required: !0 }, eventsFilter: { type: Function, required: !1 } }, beforeMount: function() {
  window.addEventListener("mouseup", this.onMouseUp, { passive: !1 }), window.addEventListener("mousemove", this.onMouseMove, { passive: !1 }), window.addEventListener("touchmove", this.onTouchMove, { passive: !1 }), window.addEventListener("touchend", this.onTouchEnd, { passive: !1 });
}, beforeUnmount: function() {
  window.removeEventListener("mouseup", this.onMouseUp), window.removeEventListener("mousemove", this.onMouseMove), window.removeEventListener("touchmove", this.onTouchMove), window.removeEventListener("touchend", this.onTouchEnd);
}, created: function() {
  this.transforming = !1, this.debouncedProcessEnd = xe(this.processEnd), this.touches = [];
}, methods: { processMove: function(t, i) {
  if (this.touches.length) {
    if (this.touches.length === 1 && i.length === 1) this.$emit("move", new Ft({ left: this.touches[0].clientX - i[0].clientX, top: this.touches[0].clientY - i[0].clientY }));
    else if (this.touches.length > 1 && this.touchResize) {
      var a = ia(i, this.$refs.container), e = this.oldGeometricProperties;
      e.count === a.count && e.count > 1 && this.$emit("resize", new Ft({ left: e.centerMass.left - a.centerMass.left, top: e.centerMass.top - a.centerMass.top }, { factor: e.spread / a.spread, center: a.centerMass })), this.oldGeometricProperties = a;
    }
    this.touches = i;
  }
}, processEnd: function() {
  this.transforming && (this.transforming = !1, this.$emit("transform-end"));
}, processStart: function() {
  this.transforming = !0, this.debouncedProcessEnd.clear();
}, processEvent: function(t) {
  return this.eventsFilter ? this.eventsFilter(t, this.transforming) !== !1 : (t.preventDefault(), t.stopPropagation(), !0);
}, onTouchStart: function(t) {
  if (t.cancelable && (this.touchMove || this.touchResize && t.touches.length > 1) && this.processEvent(t)) {
    var i = this.$refs.container, a = i.getBoundingClientRect(), e = a.left, n = a.top, s = a.bottom, r = a.right;
    this.touches = Ot(t.touches).filter((function(c) {
      return c.clientX > e && c.clientX < r && c.clientY > n && c.clientY < s;
    })), this.oldGeometricProperties = ia(this.touches, i);
  }
}, onTouchEnd: function(t) {
  t.touches.length === 0 && (this.touches = [], this.processEnd());
}, onTouchMove: function(t) {
  var i = this;
  if (this.touches.length) {
    var a = Ot(t.touches).filter((function(e) {
      return !e.identifier || i.touches.find((function(n) {
        return n.identifier === e.identifier;
      }));
    }));
    this.processEvent(t) && (this.processMove(t, a), this.processStart());
  }
}, onMouseDown: function(t) {
  if (this.mouseMove && "buttons" in t && t.buttons === 1 && this.processEvent(t)) {
    var i = { fake: !0, clientX: t.clientX, clientY: t.clientY };
    this.touches = [i], this.processStart();
  }
}, onMouseMove: function(t) {
  this.touches.length && this.processEvent(t) && this.processMove(t, [{ clientX: t.clientX, clientY: t.clientY }]);
}, onMouseUp: function() {
  this.touches = [], this.processEnd();
}, onWheel: function(t) {
  if (this.wheelResize && this.processEvent(t)) {
    var i = this.$refs.container.getBoundingClientRect(), a = i.left, e = i.top, n = 1 + this.wheelResize.ratio * (r = t.deltaY || t.detail || t.wheelDelta, (c = +r) == 0 || Ca(c) ? c : c > 0 ? 1 : -1), s = { left: t.clientX - a, top: t.clientY - e };
    this.$emit("resize", new Ft({}, { factor: n, center: s })), this.touches.length || this.debouncedProcessEnd();
  }
  var r, c;
} }, emits: ["resize", "move", "transform-end"] };
Pa.render = function(t, i, a, e, n, s) {
  return d(), j("div", { ref: "container", onTouchstart: i[1] || (i[1] = function() {
    return s.onTouchStart && s.onTouchStart.apply(s, arguments);
  }), onMousedown: i[2] || (i[2] = function() {
    return s.onMouseDown && s.onMouseDown.apply(s, arguments);
  }), onWheel: i[3] || (i[3] = function() {
    return s.onWheel && s.onWheel.apply(s, arguments);
  }) }, [X(t.$slots, "default")], 544);
};
var Me = { components: { TransformableImage: Pa }, props: { touchMove: { type: Boolean, required: !0 }, mouseMove: { type: Boolean, required: !0 }, touchResize: { type: Boolean, required: !0 }, wheelResize: { type: [Boolean, Object], required: !0 } }, emits: ["resize", "move"] };
Me.render = function(t, i, a, e, n, s) {
  var r = Rt("transformable-image");
  return d(), j(r, { "touch-move": a.touchMove, "touch-resize": a.touchResize, "mouse-move": a.mouseMove, "wheel-resize": a.wheelResize, onMove: i[1] || (i[1] = function(c) {
    return t.$emit("move", c);
  }), onResize: i[2] || (i[2] = function(c) {
    return t.$emit("resize", c);
  }) }, { default: P((function() {
    return [X(t.$slots, "default")];
  })), _: 3 }, 8, ["touch-move", "touch-resize", "mouse-move", "wheel-resize"]);
};
var ne = wt("vue-preview"), Ya = { props: { coordinates: { type: Object }, transitions: { type: Object }, image: { type: Object, default: function() {
  return {};
} }, imageClass: { type: String }, width: { type: Number }, height: { type: Number }, fill: { type: Boolean } }, data: function() {
  return { calculatedImageSize: { width: 0, height: 0 }, calculatedSize: { width: 0, height: 0 } };
}, computed: { classes: function() {
  return { root: ne({ fill: this.fill }), wrapper: ne("wrapper"), imageWrapper: ne("image-wrapper"), image: ct(ne("image"), this.imageClass) };
}, style: function() {
  if (this.fill) return {};
  var t = {};
  return this.width && (t.width = "".concat(this.size.width, "px")), this.height && (t.height = "".concat(this.size.height, "px")), this.transitions && this.transitions.enabled && (t.transition = "".concat(this.transitions.time, "ms ").concat(this.transitions.timingFunction)), t;
}, wrapperStyle: function() {
  var t = { width: "".concat(this.size.width, "px"), height: "".concat(this.size.height, "px"), left: "calc(50% - ".concat(this.size.width / 2, "px)"), top: "calc(50% - ".concat(this.size.height / 2, "px)") };
  return this.transitions && this.transitions.enabled && (t.transition = "".concat(this.transitions.time, "ms ").concat(this.transitions.timingFunction)), t;
}, imageStyle: function() {
  if (this.coordinates && this.image) {
    var t = this.coordinates.width / this.size.width, i = G(G({ rotate: 0, flip: { horizontal: !1, vertical: !1 } }, this.image.transforms), {}, { scaleX: 1 / t, scaleY: 1 / t }), a = this.imageSize.width, e = this.imageSize.height, n = Ea({ width: a, height: e }, i.rotate), s = { width: "".concat(a, "px"), height: "".concat(e, "px"), left: "0px", top: "0px" }, r = { rotate: { left: (a - n.width) * i.scaleX / 2, top: (e - n.height) * i.scaleY / 2 }, scale: { left: (1 - i.scaleX) * a / 2, top: (1 - i.scaleY) * e / 2 } };
    return s.transform = `translate(
				`.concat(-this.coordinates.left / t - r.rotate.left - r.scale.left, "px,").concat(-this.coordinates.top / t - r.rotate.top - r.scale.top, "px) ") + Oa(i), this.transitions && this.transitions.enabled && (s.transition = "".concat(this.transitions.time, "ms ").concat(this.transitions.timingFunction)), s;
  }
  return {};
}, size: function() {
  return { width: this.width || this.calculatedSize.width, height: this.height || this.calculatedSize.height };
}, imageSize: function() {
  return { width: this.image.width || this.calculatedImageSize.width, height: this.image.height || this.calculatedImageSize.height };
} }, watch: { image: function(t) {
  (t.width || t.height) && this.onChangeImage();
} }, mounted: function() {
  var t = this;
  this.onChangeImage(), this.$refs.image.addEventListener("load", (function() {
    t.refreshImage();
  })), window.addEventListener("resize", this.refresh), window.addEventListener("orientationchange", this.refresh);
}, unmounted: function() {
  window.removeEventListener("resize", this.refresh), window.removeEventListener("orientationchange", this.refresh);
}, methods: { refreshImage: function() {
  var t = this.$refs.image;
  this.calculatedImageSize.height = t.naturalHeight, this.calculatedImageSize.width = t.naturalWidth;
}, refresh: function() {
  var t = this.$refs.root;
  this.width || (this.calculatedSize.width = t.clientWidth), this.height || (this.calculatedSize.height = t.clientHeight);
}, onChangeImage: function() {
  var t = this.$refs.image;
  t && t.complete && this.refreshImage(), this.refresh();
} } };
Ya.render = function(t, i, a, e, n, s) {
  return d(), j("div", { ref: "root", class: s.classes.root, style: s.style }, [$("div", { ref: "wrapper", class: s.classes.wrapper, style: s.wrapperStyle }, [J($("img", { ref: "image", src: a.image && a.image.src, class: s.classes.image, style: s.imageStyle }, null, 14, ["src"]), [[mt, a.image && a.image.src]])], 6)], 6);
};
var La = { components: { Preview: Ya }, inheritAttrs: !1 };
La.render = function(t, i, a, e, n, s) {
  var r = Rt("preview");
  return d(), j(r, ze(t.$attrs, { fill: !0 }), null, 16);
};
var ye = wt("vue-rectangle-stencil"), Ha = { name: "RectangleStencil", components: { StencilPreview: La, BoundingBox: Ia, DraggableArea: Ba }, props: { image: { type: Object }, coordinates: { type: Object }, stencilCoordinates: { type: Object }, handlers: { type: Object }, handlersComponent: { type: [Object, String], default: function() {
  return De;
} }, lines: { type: Object }, linesComponent: { type: [Object, String], default: function() {
  return Ee;
} }, aspectRatio: { type: [Number, String] }, minAspectRatio: { type: [Number, String] }, maxAspectRatio: { type: [Number, String] }, movable: { type: Boolean, default: !0 }, resizable: { type: Boolean, default: !0 }, transitions: { type: Object }, movingClass: { type: String }, resizingClass: { type: String }, previewClass: { type: String }, boundingBoxClass: { type: String }, linesClasses: { type: Object, default: function() {
  return {};
} }, linesWrappersClasses: { type: Object, default: function() {
  return {};
} }, handlersClasses: { type: Object, default: function() {
  return {};
} }, handlersWrappersClasses: { type: Object, default: function() {
  return {};
} } }, data: function() {
  return { moving: !1, resizing: !1 };
}, computed: { classes: function() {
  return { stencil: ct(ye({ movable: this.movable, moving: this.moving, resizing: this.resizing }), this.moving && this.movingClass, this.resizing && this.resizingClass), preview: ct(ye("preview"), this.previewClass), boundingBox: ct(ye("bounding-box"), this.boundingBoxClass) };
}, style: function() {
  var t = this.stencilCoordinates, i = t.height, a = t.width, e = t.left, n = t.top, s = { width: "".concat(a, "px"), height: "".concat(i, "px"), transform: "translate(".concat(e, "px, ").concat(n, "px)") };
  return this.transitions && this.transitions.enabled && (s.transition = "".concat(this.transitions.time, "ms ").concat(this.transitions.timingFunction)), s;
} }, methods: { onMove: function(t) {
  this.$emit("move", t), this.moving = !0;
}, onMoveEnd: function() {
  this.$emit("move-end"), this.moving = !1;
}, onResize: function(t) {
  this.$emit("resize", t), this.resizing = !0;
}, onResizeEnd: function() {
  this.$emit("resize-end"), this.resizing = !1;
}, aspectRatios: function() {
  return { minimum: this.aspectRatio || this.minAspectRatio, maximum: this.aspectRatio || this.maxAspectRatio };
} }, emits: ["resize", "resize-end", "move", "move-end"] };
Ha.render = function(t, i, a, e, n, s) {
  var r = Rt("stencil-preview"), c = Rt("draggable-area"), o = Rt("bounding-box");
  return d(), j("div", { class: s.classes.stencil, style: s.style }, [$(o, { width: a.stencilCoordinates.width, height: a.stencilCoordinates.height, transitions: a.transitions, class: s.classes.boundingBox, handlers: a.handlers, "handlers-component": a.handlersComponent, "handlers-classes": a.handlersClasses, "handlers-wrappers-classes": a.handlersWrappersClasses, lines: a.lines, "lines-component": a.linesComponent, "lines-classes": a.linesClasses, "lines-wrappers-classes": a.linesWrappersClasses, resizable: a.resizable, onResize: s.onResize, onResizeEnd: s.onResizeEnd }, { default: P((function() {
    return [$(c, { movable: a.movable, onMove: s.onMove, onMoveEnd: s.onMoveEnd }, { default: P((function() {
      return [$(r, { image: a.image, coordinates: a.coordinates, width: a.stencilCoordinates.width, height: a.stencilCoordinates.height, class: s.classes.preview, transitions: a.transitions }, null, 8, ["image", "coordinates", "width", "height", "class", "transitions"])];
    })), _: 1 }, 8, ["movable", "onMove", "onMoveEnd"])];
  })), _: 1 }, 8, ["width", "height", "transitions", "class", "handlers", "handlers-component", "handlers-classes", "handlers-wrappers-classes", "lines", "lines-component", "lines-classes", "lines-wrappers-classes", "resizable", "onResize", "onResizeEnd"])], 6);
};
var Ic = ["transitions"], zt = wt("vue-advanced-cropper"), Wa = { name: "Cropper", components: { BackgroundWrapper: Me }, props: { src: { type: String, default: null }, stencilComponent: { type: [Object, String], default: function() {
  return Ha;
} }, backgroundWrapperComponent: { type: [Object, String], default: function() {
  return Me;
} }, stencilProps: { type: Object, default: function() {
  return {};
} }, autoZoom: { type: Boolean, default: !1 }, imageClass: { type: String }, boundariesClass: { type: String }, backgroundClass: { type: String }, foregroundClass: { type: String }, minWidth: { type: [Number, String] }, minHeight: { type: [Number, String] }, maxWidth: { type: [Number, String] }, maxHeight: { type: [Number, String] }, debounce: { type: [Boolean, Number], default: 500 }, transitions: { type: Boolean, default: !0 }, checkOrientation: { type: Boolean, default: !0 }, canvas: { type: [Object, Boolean], default: !0 }, crossOrigin: { type: [Boolean, String], default: void 0 }, transitionTime: { type: Number, default: 300 }, imageRestriction: { type: String, default: "fit-area", validator: function(t) {
  return mc.indexOf(t) !== -1;
} }, roundResult: { type: Boolean, default: !0 }, defaultSize: { type: [Function, Object] }, defaultPosition: { type: [Function, Object] }, defaultVisibleArea: { type: [Function, Object] }, defaultTransforms: { type: [Function, Object] }, defaultBoundaries: { type: [Function, String], validator: function(t) {
  return !(typeof t == "string" && t !== "fill" && t !== "fit");
} }, priority: { type: String, default: "coordinates" }, stencilSize: { type: [Object, Function] }, resizeImage: { type: [Boolean, Object], default: !0 }, moveImage: { type: [Boolean, Object], default: !0 }, autoZoomAlgorithm: { type: Function }, resizeAlgorithm: { type: Function, default: function(t) {
  var i = t.event, a = t.coordinates, e = t.aspectRatio, n = t.positionRestrictions, s = t.sizeRestrictions, r = E(E({}, a), { right: a.left + a.width, bottom: a.top + a.height }), c = i.params || {}, o = E({}, i.directions), l = c.allowedDirections || { left: !0, right: !0, bottom: !0, top: !0 };
  s.widthFrozen && (o.left = 0, o.right = 0), s.heightFrozen && (o.top = 0, o.bottom = 0), St.forEach((function(T) {
    l[T] || (o[T] = 0);
  }));
  var m = Mt(r, o = aa({ coordinates: r, directions: o, sizeRestrictions: s, positionRestrictions: n })).width, f = Mt(r, o).height, v = c.preserveRatio ? Q(r) : pe(m / f, e);
  if (v) {
    var M = c.respectDirection;
    if (M || (M = r.width >= r.height || v === 1 ? "width" : "height"), M === "width") {
      var C = m / v - r.height;
      if (l.top && l.bottom) {
        var V = o.top, N = o.bottom;
        o.bottom = se(C, N, V), o.top = se(C, V, N);
      } else l.bottom ? o.bottom = C : l.top ? o.top = C : l.right ? o.right = 0 : l.left && (o.left = 0);
    } else if (M === "height") {
      var et = r.width - f * v;
      if (l.left && l.right) {
        var U = o.left, H = o.right;
        o.left = -se(et, U, H), o.right = -se(et, H, U);
      } else l.left ? o.left = -et : l.right ? o.right = -et : l.top ? o.top = 0 : l.bottom && (o.bottom = 0);
    }
    o = aa({ directions: o, coordinates: r, sizeRestrictions: s, positionRestrictions: n, preserveRatio: !0, compensate: c.compensate });
  }
  return m = Mt(r, o).width, f = Mt(r, o).height, (v = c.preserveRatio ? Q(r) : pe(m / f, e)) && Math.abs(v - m / f) > 1e-3 && St.forEach((function(T) {
    l[T] || (o[T] = 0);
  })), $e({ event: new Te({ left: -o.left, top: -o.top }), coordinates: { width: a.width + o.right + o.left, height: a.height + o.top + o.bottom, left: a.left, top: a.top }, positionRestrictions: n });
} }, moveAlgorithm: { type: Function, default: $e }, initStretcher: { type: Function, default: function(t) {
  var i = t.stretcher, a = t.imageSize, e = Q(a);
  i.style.width = a.width + "px", i.style.height = i.clientWidth / e + "px", i.style.width = i.clientWidth + "px";
} }, fitCoordinates: { type: Function, default: function(t) {
  var i = t.visibleArea, a = t.coordinates, e = t.aspectRatio, n = t.sizeRestrictions, s = t.positionRestrictions, r = E(E({}, a), Ct({ width: a.width, height: a.height, aspectRatio: e, sizeRestrictions: { maxWidth: i.width, maxHeight: i.height, minHeight: Math.min(i.height, n.minHeight), minWidth: Math.min(i.width, n.minWidth) } }));
  return r = ut(r = pt(r, Wt(dt(a), dt(r))), ue(At(i), s));
} }, fitVisibleArea: { type: Function, default: function(t) {
  var i = t.visibleArea, a = t.boundaries, e = t.getAreaRestrictions, n = t.coordinates, s = E({}, i);
  s.height = s.width / Q(a), s.top += (i.height - s.height) / 2, (n.height - s.height > 0 || n.width - s.width > 0) && (s = bt(s, Math.max(n.height / s.height, n.width / s.width)));
  var r = le(Nt(n, At(s = bt(s, de(s, e({ visibleArea: s, type: "resize" }))))));
  return s.width < n.width && (r.left = 0), s.height < n.height && (r.top = 0), s = ut(s = pt(s, r), e({ visibleArea: s, type: "move" }));
} }, areaRestrictionsAlgorithm: { type: Function, default: function(t) {
  var i = t.visibleArea, a = t.boundaries, e = t.imageSize, n = t.imageRestriction, s = t.type, r = {};
  return n === "fill-area" ? r = { left: 0, top: 0, right: e.width, bottom: e.height } : n === "fit-area" && (Q(a) > Q(e) ? (r = { top: 0, bottom: e.height }, i && s === "move" && (i.width > e.width ? (r.left = -(i.width - e.width) / 2, r.right = e.width - r.left) : (r.left = 0, r.right = e.width))) : (r = { left: 0, right: e.width }, i && s === "move" && (i.height > e.height ? (r.top = -(i.height - e.height) / 2, r.bottom = e.height - r.top) : (r.top = 0, r.bottom = e.height)))), r;
} }, sizeRestrictionsAlgorithm: { type: Function, default: function(t) {
  return { minWidth: t.minWidth, minHeight: t.minHeight, maxWidth: t.maxWidth, maxHeight: t.maxHeight };
} }, positionRestrictionsAlgorithm: { type: Function, default: function(t) {
  var i = t.imageSize, a = {};
  return t.imageRestriction !== "none" && (a = { left: 0, top: 0, right: i.width, bottom: i.height }), a;
} } }, data: function() {
  return { transitionsActive: !1, imageLoaded: !1, imageAttributes: { width: null, height: null, crossOrigin: null, src: null }, defaultImageTransforms: { rotate: 0, flip: { horizontal: !1, vertical: !1 } }, appliedImageTransforms: { rotate: 0, flip: { horizontal: !1, vertical: !1 } }, boundaries: { width: 0, height: 0 }, visibleArea: null, coordinates: G({}, Je) };
}, computed: { image: function() {
  return { src: this.imageAttributes.src, width: this.imageAttributes.width, height: this.imageAttributes.height, transforms: this.imageTransforms };
}, imageTransforms: function() {
  return { rotate: this.appliedImageTransforms.rotate, flip: { horizontal: this.appliedImageTransforms.flip.horizontal, vertical: this.appliedImageTransforms.flip.vertical }, translateX: this.visibleArea ? this.visibleArea.left / this.coefficient : 0, translateY: this.visibleArea ? this.visibleArea.top / this.coefficient : 0, scaleX: 1 / this.coefficient, scaleY: 1 / this.coefficient };
}, imageSize: function() {
  var t = (function(i) {
    return i * Math.PI / 180;
  })(this.imageTransforms.rotate);
  return { width: Math.abs(this.imageAttributes.width * Math.cos(t)) + Math.abs(this.imageAttributes.height * Math.sin(t)), height: Math.abs(this.imageAttributes.width * Math.sin(t)) + Math.abs(this.imageAttributes.height * Math.cos(t)) };
}, initialized: function() {
  return !!(this.visibleArea && this.imageLoaded);
}, settings: function() {
  var t = we(this.resizeImage, { touch: !0, wheel: { ratio: 0.1 }, adjustStencil: !0 }, { touch: !1, wheel: !1, adjustStencil: !1 });
  return { moveImage: we(this.moveImage, { touch: !0, mouse: !0 }, { touch: !1, mouse: !1 }), resizeImage: t };
}, coefficient: function() {
  return this.visibleArea ? this.visibleArea.width / this.boundaries.width : 0;
}, areaRestrictions: function() {
  return this.imageLoaded ? this.areaRestrictionsAlgorithm({ imageSize: this.imageSize, imageRestriction: this.imageRestriction, boundaries: this.boundaries }) : {};
}, transitionsOptions: function() {
  return { enabled: this.transitionsActive, timingFunction: "ease-in-out", time: 350 };
}, sizeRestrictions: function() {
  if (this.boundaries.width && this.boundaries.height && this.imageSize.width && this.imageSize.height) {
    var t = this.sizeRestrictionsAlgorithm({ imageSize: this.imageSize, minWidth: lt(this.minWidth) ? 0 : ae(this.minWidth), minHeight: lt(this.minHeight) ? 0 : ae(this.minHeight), maxWidth: lt(this.maxWidth) ? 1 / 0 : ae(this.maxWidth), maxHeight: lt(this.maxHeight) ? 1 / 0 : ae(this.maxHeight) });
    if (t = (function(e) {
      var n = e.areaRestrictions, s = e.sizeRestrictions, r = e.boundaries, c = e.positionRestrictions, o = E(E({}, s), { minWidth: s.minWidth !== void 0 ? s.minWidth : 0, minHeight: s.minHeight !== void 0 ? s.minHeight : 0, maxWidth: s.maxWidth !== void 0 ? s.maxWidth : 1 / 0, maxHeight: s.maxHeight !== void 0 ? s.maxHeight : 1 / 0 });
      c.left !== void 0 && c.right !== void 0 && (o.maxWidth = Math.min(o.maxWidth, c.right - c.left)), c.bottom !== void 0 && c.top !== void 0 && (o.maxHeight = Math.min(o.maxHeight, c.bottom - c.top));
      var l = ke(n), m = Da(r, l);
      return l.width < 1 / 0 && (!o.maxWidth || o.maxWidth > m.width) && (o.maxWidth = Math.min(o.maxWidth, m.width)), l.height < 1 / 0 && (!o.maxHeight || o.maxHeight > m.height) && (o.maxHeight = Math.min(o.maxHeight, m.height)), o.minWidth > o.maxWidth && (o.minWidth = o.maxWidth, o.widthFrozen = !0), o.minHeight > o.maxHeight && (o.minHeight = o.maxHeight, o.heightFrozen = !0), o;
    })({ sizeRestrictions: t, areaRestrictions: this.getAreaRestrictions({ visibleArea: this.visibleArea, type: "resize" }), imageSize: this.imageSize, boundaries: this.boundaries, positionRestrictions: this.positionRestrictions, imageRestriction: this.imageRestriction, visibleArea: this.visibleArea, stencilSize: this.getStencilSize() }), this.visibleArea && this.stencilSize) {
      var i = this.getStencilSize(), a = ke(this.getAreaRestrictions({ visibleArea: this.visibleArea, type: "resize" }));
      t.maxWidth = Math.min(t.maxWidth, a.width * i.width / this.boundaries.width), t.maxHeight = Math.min(t.maxHeight, a.height * i.height / this.boundaries.height), t.maxWidth < t.minWidth && (t.minWidth = t.maxWidth), t.maxHeight < t.minHeight && (t.minHeight = t.maxHeight);
    }
    return t;
  }
  return { minWidth: 0, minHeight: 0, maxWidth: 0, maxHeight: 0 };
}, positionRestrictions: function() {
  return this.positionRestrictionsAlgorithm({ imageSize: this.imageSize, imageRestriction: this.imageRestriction });
}, classes: function() {
  return { cropper: zt(), image: ct(zt("image"), this.imageClass), stencil: zt("stencil"), boundaries: ct(zt("boundaries"), this.boundariesClass), stretcher: ct(zt("stretcher")), background: ct(zt("background"), this.backgroundClass), foreground: ct(zt("foreground"), this.foregroundClass), imageWrapper: ct(zt("image-wrapper")), cropperWrapper: ct(zt("cropper-wrapper")) };
}, stencilCoordinates: function() {
  if (this.initialized) {
    var t = this.coordinates, i = t.width, a = t.height, e = t.left, n = t.top;
    return { width: i / this.coefficient, height: a / this.coefficient, left: (e - this.visibleArea.left) / this.coefficient, top: (n - this.visibleArea.top) / this.coefficient };
  }
  return this.defaultCoordinates();
}, boundariesStyle: function() {
  var t = { width: this.boundaries.width ? "".concat(Math.round(this.boundaries.width), "px") : "auto", height: this.boundaries.height ? "".concat(Math.round(this.boundaries.height), "px") : "auto", transition: "opacity ".concat(this.transitionTime, "ms"), pointerEvents: this.imageLoaded ? "all" : "none" };
  return this.imageLoaded || (t.opacity = "0"), t;
}, imageStyle: function() {
  var t = this.imageAttributes.width > this.imageAttributes.height ? { width: Math.min(1024, this.imageAttributes.width), height: Math.min(1024, this.imageAttributes.width) / (this.imageAttributes.width / this.imageAttributes.height) } : { height: Math.min(1024, this.imageAttributes.height), width: Math.min(1024, this.imageAttributes.height) * (this.imageAttributes.width / this.imageAttributes.height) }, i = { left: (t.width - this.imageSize.width) / (2 * this.coefficient), top: (t.height - this.imageSize.height) / (2 * this.coefficient) }, a = { left: (1 - 1 / this.coefficient) * t.width / 2, top: (1 - 1 / this.coefficient) * t.height / 2 }, e = G(G({}, this.imageTransforms), {}, { scaleX: this.imageTransforms.scaleX * (this.imageAttributes.width / t.width), scaleY: this.imageTransforms.scaleY * (this.imageAttributes.height / t.height) }), n = { width: "".concat(t.width, "px"), height: "".concat(t.height, "px"), left: "0px", top: "0px", transform: "translate(".concat(-i.left - a.left - this.imageTransforms.translateX, "px, ").concat(-i.top - a.top - this.imageTransforms.translateY, "px)") + Oa(e) };
  return this.transitionsOptions.enabled && (n.transition = "".concat(this.transitionsOptions.time, "ms ").concat(this.transitionsOptions.timingFunction)), n;
} }, watch: { src: function() {
  this.onChangeImage();
}, stencilComponent: function() {
  var t = this;
  this.$nextTick((function() {
    t.resetCoordinates(), t.runAutoZoom("setCoordinates"), t.onChange();
  }));
}, minWidth: function() {
  this.onPropsChange();
}, maxWidth: function() {
  this.onPropsChange();
}, minHeight: function() {
  this.onPropsChange();
}, maxHeight: function() {
  this.onPropsChange();
}, imageRestriction: function() {
  this.reset();
}, stencilProps: function(t, i) {
  ["aspectRatio", "minAspectRatio", "maxAspectRatio"].find((function(a) {
    return t[a] !== i[a];
  })) && this.$nextTick(this.onPropsChange);
} }, created: function() {
  this.debouncedUpdate = xe(this.update, this.debounce), this.debouncedDisableTransitions = xe(this.disableTransitions, this.transitionsOptions.time), this.awaiting = !1;
}, mounted: function() {
  this.$refs.image.addEventListener("load", this.onSuccessLoadImage), this.$refs.image.addEventListener("error", this.onFailLoadImage), this.onChangeImage(), window.addEventListener("resize", this.refresh), window.addEventListener("orientationchange", this.refresh);
}, unmounted: function() {
  window.removeEventListener("resize", this.refresh), window.removeEventListener("orientationchange", this.refresh), this.imageAttributes.revoke && this.imageAttributes.src && URL.revokeObjectURL(this.imageAttributes.src), this.debouncedUpdate.clear(), this.debouncedDisableTransitions.clear();
}, methods: { getResult: function() {
  var t = this.initialized ? this.prepareResult(G({}, this.coordinates)) : this.defaultCoordinates(), i = { rotate: this.imageTransforms.rotate % 360, flip: G({}, this.imageTransforms.flip) };
  if (this.src && this.imageLoaded) {
    var a = this;
    return { image: this.image, coordinates: t, visibleArea: this.visibleArea ? G({}, this.visibleArea) : null, imageTransforms: i, get canvas() {
      return a.canvas ? a.getCanvas() : void 0;
    } };
  }
  return { image: this.image, coordinates: t, visibleArea: this.visibleArea ? G({}, this.visibleArea) : null, canvas: void 0, imageTransforms: i };
}, zoom: function(t, i) {
  var a = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, e = a.transitions, n = e === void 0 || e;
  this.onManipulateImage(new Ft({}, { factor: 1 / t, center: i }), { normalize: !1, transitions: n });
}, move: function(t, i) {
  var a = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, e = a.transitions, n = e === void 0 || e;
  this.onManipulateImage(new Ft({ left: t || 0, top: i || 0 }), { normalize: !1, transitions: n });
}, setCoordinates: function(t) {
  var i = this, a = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, e = a.autoZoom, n = e === void 0 || e, s = a.transitions, r = s === void 0 || s;
  this.$nextTick((function() {
    i.imageLoaded ? (i.transitionsActive || (r && i.enableTransitions(), i.coordinates = i.applyTransform(t), n && i.runAutoZoom("setCoordinates"), r && i.debouncedDisableTransitions()), i.onChange()) : i.delayedTransforms = t;
  }));
}, refresh: function() {
  var t = this, i = this.$refs.image;
  if (this.src && i) return this.initialized ? this.updateVisibleArea().then((function() {
    t.onChange();
  })) : this.resetVisibleArea().then((function() {
    t.onChange();
  }));
}, reset: function() {
  var t = this;
  return this.resetVisibleArea().then((function() {
    t.onChange(!1);
  }));
}, awaitRender: function(t) {
  var i = this;
  this.awaiting || (this.awaiting = !0, this.$nextTick((function() {
    t(), i.awaiting = !1;
  })));
}, prepareResult: function(t) {
  return this.roundResult ? (function(i) {
    var a = i.coordinates, e = i.sizeRestrictions, n = i.positionRestrictions, s = { width: Math.round(a.width), height: Math.round(a.height), left: Math.round(a.left), top: Math.round(a.top) };
    return s.width > e.maxWidth ? s.width = Math.floor(a.width) : s.width < e.minWidth && (s.width = Math.ceil(a.width)), s.height > e.maxHeight ? s.height = Math.floor(a.height) : s.height < e.minHeight && (s.height = Math.ceil(a.height)), ut(s, n);
  })(G(G({}, this.getPublicProperties()), {}, { positionRestrictions: ie(this.positionRestrictions, this.visibleArea), coordinates: t })) : t;
}, processAutoZoom: function(t, i, a, e) {
  var n = this.autoZoomAlgorithm;
  n || (n = this.stencilSize ? vc : this.autoZoom ? gc : yc);
  var s = n({ event: { type: t, params: e }, visibleArea: i, coordinates: a, boundaries: this.boundaries, aspectRatio: this.getAspectRatio(), positionRestrictions: this.positionRestrictions, getAreaRestrictions: this.getAreaRestrictions, sizeRestrictions: this.sizeRestrictions, stencilSize: this.getStencilSize() });
  return G(G({}, s), {}, { changed: !_e(s.visibleArea, i) || !_e(s.coordinates, a) });
}, runAutoZoom: function(t) {
  var i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, a = i.transitions, e = a !== void 0 && a, n = nc(i, Ic), s = this.processAutoZoom(t, this.visibleArea, this.coordinates, n), r = s.visibleArea, c = s.coordinates, o = s.changed;
  e && o && this.enableTransitions(), this.visibleArea = r, this.coordinates = c, e && o && this.debouncedDisableTransitions();
}, normalizeEvent: function(t) {
  return (function(i) {
    var a = i.event, e = i.visibleArea, n = i.coefficient;
    if (a.type === "manipulateImage") return E(E({}, a), { move: { left: a.move && a.move.left ? n * a.move.left : 0, top: a.move && a.move.top ? n * a.move.top : 0 }, scale: { factor: a.scale && a.scale.factor ? a.scale.factor : 1, center: a.scale && a.scale.center ? { left: a.scale.center.left * n + e.left, top: a.scale.center.top * n + e.top } : null } });
    if (a.type === "resize") {
      var s = E(E({}, a), { directions: E({}, a.directions) });
      return St.forEach((function(c) {
        s.directions[c] *= n;
      })), s;
    }
    if (a.type === "move") {
      var r = E(E({}, a), { directions: E({}, a.directions) });
      return hc.forEach((function(c) {
        r.directions[c] *= n;
      })), r;
    }
    return a;
  })(G(G({}, this.getPublicProperties()), {}, { event: t }));
}, getCanvas: function() {
  if (this.$refs.canvas) {
    var t = this.$refs.canvas, i = this.$refs.image, a = this.imageTransforms.rotate !== 0 || this.imageTransforms.flip.horizontal || this.imageTransforms.flip.vertical ? (function(c, o, l) {
      var m = l.rotate, f = l.flip, v = { width: o.naturalWidth, height: o.naturalHeight }, M = Ea(v, m), C = c.getContext("2d");
      c.height = M.height, c.width = M.width, C.save();
      var V = Dt(dt(E({ left: 0, top: 0 }, v)), m);
      return C.translate(-(V.left - M.width / 2), -(V.top - M.height / 2)), C.rotate(m * Math.PI / 180), C.translate(f.horizontal ? v.width : 0, f.vertical ? v.height : 0), C.scale(f.horizontal ? -1 : 1, f.vertical ? -1 : 1), C.drawImage(o, 0, 0, v.width, v.height), C.restore(), c;
    })(this.$refs.sourceCanvas, i, this.imageTransforms) : i, e = G({ minWidth: 0, minHeight: 0, maxWidth: 1 / 0, maxHeight: 1 / 0, maxArea: this.maxCanvasSize, imageSmoothingEnabled: !0, imageSmoothingQuality: "high", fillColor: "transparent" }, this.canvas), n = function(c) {
      return c.find((function(o) {
        return l = o, !Number.isNaN(parseFloat(l)) && isFinite(l);
        var l;
      }));
    }, s = Ct({ sizeRestrictions: { minWidth: n([e.width, e.minWidth]) || 0, minHeight: n([e.height, e.minHeight]) || 0, maxWidth: n([e.width, e.maxWidth]) || 1 / 0, maxHeight: n([e.height, e.maxHeight]) || 1 / 0 }, width: this.coordinates.width, height: this.coordinates.height, aspectRatio: { minimum: this.coordinates.width / this.coordinates.height, maximum: this.coordinates.width / this.coordinates.height } });
    if (e.maxArea && s.width * s.height > e.maxArea) {
      var r = Math.sqrt(e.maxArea / (s.width * s.height));
      s = { width: Math.round(r * s.width), height: Math.round(r * s.height) };
    }
    return (function(c, o, l, m, f) {
      c.width = m ? m.width : l.width, c.height = m ? m.height : l.height;
      var v = c.getContext("2d");
      v.clearRect(0, 0, c.width, c.height), f && (f.imageSmoothingEnabled && (v.imageSmoothingEnabled = f.imageSmoothingEnabled), f.imageSmoothingQuality && (v.imageSmoothingQuality = f.imageSmoothingQuality), f.fillColor && (v.fillStyle = f.fillColor, v.fillRect(0, 0, c.width, c.height), v.save()));
      var M = l.left < 0 ? -l.left : 0, C = l.top < 0 ? -l.top : 0;
      v.drawImage(o, l.left + M, l.top + C, l.width, l.height, M * (c.width / l.width), C * (c.height / l.height), c.width, c.height);
    })(t, a, this.coordinates, s, e), t;
  }
}, update: function() {
  this.$emit("change", this.getResult());
}, applyTransform: function(t) {
  var i = arguments.length > 1 && arguments[1] !== void 0 && arguments[1], a = this.visibleArea && i ? fc(this.sizeRestrictions, this.visibleArea) : this.sizeRestrictions, e = this.visibleArea && i ? ie(this.positionRestrictions, this.visibleArea) : this.positionRestrictions;
  return pc({ transform: t, coordinates: this.coordinates, imageSize: this.imageSize, sizeRestrictions: a, positionRestrictions: e, aspectRatio: this.getAspectRatio(), visibleArea: this.visibleArea });
}, resetCoordinates: function() {
  var t = this;
  if (this.$refs.image) {
    this.$refs.cropper, this.$refs.image;
    var i = this.defaultSize;
    i || (i = this.stencilSize ? wc : xc);
    var a = this.sizeRestrictions;
    a.minWidth, a.minHeight, a.maxWidth, a.maxHeight;
    var e = Ht(i) ? i({ boundaries: this.boundaries, imageSize: this.imageSize, aspectRatio: this.getAspectRatio(), sizeRestrictions: this.sizeRestrictions, stencilSize: this.getStencilSize(), visibleArea: this.visibleArea }) : i, n = this.defaultPosition || bc, s = [e, function(r) {
      var c = r.coordinates;
      return G({}, Ht(n) ? n({ coordinates: c, imageSize: t.imageSize, visibleArea: t.visibleArea }) : t.defaultPosition);
    }];
    this.delayedTransforms && s.push.apply(s, Ot(Array.isArray(this.delayedTransforms) ? this.delayedTransforms : [this.delayedTransforms])), this.coordinates = this.applyTransform(s, !0), this.delayedTransforms = null;
  }
}, clearImage: function() {
  var t = this;
  this.imageLoaded = !1, setTimeout((function() {
    var i = t.$refs.stretcher;
    i && (i.style.height = "auto", i.style.width = "auto"), t.coordinates = t.defaultCoordinates(), t.boundaries = { width: 0, height: 0 };
  }), this.transitionTime);
}, enableTransitions: function() {
  this.transitions && (this.transitionsActive = !0);
}, disableTransitions: function() {
  this.transitionsActive = !1;
}, updateBoundaries: function() {
  var t = this, i = this.$refs.stretcher, a = this.$refs.cropper;
  return this.initStretcher({ cropper: a, stretcher: i, imageSize: this.imageSize }), this.$nextTick().then((function() {
    var e = { cropper: a, imageSize: t.imageSize };
    if (Ht(t.defaultBoundaries) ? t.boundaries = t.defaultBoundaries(e) : t.defaultBoundaries === "fit" ? t.boundaries = (function(n) {
      var s = n.cropper, r = n.imageSize, c = s.clientHeight, o = s.clientWidth, l = c, m = r.width * c / r.height;
      return m > o && (m = o, l = r.height * o / r.width), { width: m, height: l };
    })(e) : t.boundaries = (function(n) {
      var s = n.cropper;
      return { width: s.clientWidth, height: s.clientHeight };
    })(e), !t.boundaries.width || !t.boundaries.height) throw new Error("It's impossible to fit the cropper in the current container");
  }));
}, resetVisibleArea: function() {
  var t = this;
  return this.appliedImageTransforms = G(G({}, this.defaultImageTransforms), {}, { flip: G({}, this.defaultImageTransforms.flip) }), this.updateBoundaries().then((function() {
    t.priority !== "visible-area" && (t.visibleArea = null, t.resetCoordinates());
    var i, a, e, n, s, r, c = t.defaultVisibleArea || kc;
    t.visibleArea = Ht(c) ? c({ imageSize: t.imageSize, boundaries: t.boundaries, coordinates: t.priority !== "visible-area" ? t.coordinates : null, getAreaRestrictions: t.getAreaRestrictions, stencilSize: t.getStencilSize() }) : t.defaultVisibleArea, t.visibleArea = (i = { visibleArea: t.visibleArea, boundaries: t.boundaries, getAreaRestrictions: t.getAreaRestrictions }, a = i.visibleArea, e = i.boundaries, n = i.getAreaRestrictions, s = E({}, a), r = Q(e), s.width / s.height !== r && (s.height = s.width / r), ut(s, n({ visibleArea: s, type: "move" }))), t.priority === "visible-area" ? t.resetCoordinates() : t.coordinates = t.fitCoordinates({ visibleArea: t.visibleArea, coordinates: t.coordinates, aspectRatio: t.getAspectRatio(), positionRestrictions: t.positionRestrictions, sizeRestrictions: t.sizeRestrictions }), t.runAutoZoom("resetVisibleArea");
  })).catch((function() {
    t.visibleArea = null;
  }));
}, updateVisibleArea: function() {
  var t = this;
  return this.updateBoundaries().then((function() {
    t.visibleArea = t.fitVisibleArea({ imageSize: t.imageSize, boundaries: t.boundaries, visibleArea: t.visibleArea, coordinates: t.coordinates, getAreaRestrictions: t.getAreaRestrictions }), t.coordinates = t.fitCoordinates({ visibleArea: t.visibleArea, coordinates: t.coordinates, aspectRatio: t.getAspectRatio(), positionRestrictions: t.positionRestrictions, sizeRestrictions: t.sizeRestrictions }), t.runAutoZoom("updateVisibleArea");
  })).catch((function() {
    t.visibleArea = null;
  }));
}, onChange: function() {
  var t = !(arguments.length > 0 && arguments[0] !== void 0) || arguments[0];
  t && this.debounce ? this.debouncedUpdate() : this.update();
}, onChangeImage: function() {
  var t, i = this;
  if (this.imageLoaded = !1, this.delayedTransforms = null, this.src) {
    if ((function(n) {
      if (Ge(n)) return !1;
      var s = window.location, r = /(\w+:)?(?:\/\/)([\w.-]+)?(?::(\d+))?\/?/.exec(n) || [], c = { protocol: r[1] || "", host: r[2] || "", port: r[3] || "" }, o = function(l) {
        return l.port || ((l.protocol || s.protocol) === "http" ? 80 : 433);
      };
      return !(!c.protocol && !c.host && !c.port || c.protocol && c.protocol == s.protocol && c.host && c.host == s.host && c.host && o(c) == o(s));
    })(this.src)) {
      var a = lt(this.crossOrigin) ? this.canvas : this.crossOrigin;
      a === !0 && (a = "anonymous"), this.imageAttributes.crossOrigin = a || null;
    }
    if (this.checkOrientation) {
      var e = (t = this.src, new Promise((function(n) {
        Ec(t).then((function(s) {
          var r = jc(s);
          n(s ? { source: t, arrayBuffer: s, orientation: r } : { source: t, arrayBuffer: null, orientation: null });
        })).catch((function(s) {
          console.warn(s), n({ source: t, arrayBuffer: null, orientation: null });
        }));
      })));
      setTimeout((function() {
        e.then(i.onParseImage);
      }), this.transitionTime);
    } else setTimeout((function() {
      i.onParseImage({ source: i.src });
    }), this.transitionTime);
  } else this.clearImage();
}, onFailLoadImage: function() {
  this.imageAttributes.src && (this.clearImage(), this.$emit("error"));
}, onSuccessLoadImage: function() {
  var t = this, i = this.$refs.image;
  i && !this.imageLoaded && (this.imageAttributes.height = i.naturalHeight, this.imageAttributes.width = i.naturalWidth, this.imageLoaded = !0, this.resetVisibleArea().then((function() {
    t.$emit("ready"), t.onChange(!1);
  })));
}, onParseImage: function(t) {
  var i = this, a = t.source, e = t.arrayBuffer, n = t.orientation;
  this.imageAttributes.revoke && this.imageAttributes.src && URL.revokeObjectURL(this.imageAttributes.src), this.imageAttributes.revoke = !1, e && n && n > 1 ? za(a) || !Ge(a) ? (this.imageAttributes.src = URL.createObjectURL(new Blob([e])), this.imageAttributes.revoke = !0) : this.imageAttributes.src = (function(s) {
    for (var r = [], c = new Uint8Array(s); c.length > 0; ) {
      var o = c.subarray(0, 8192);
      r.push(String.fromCharCode.apply(null, Array.from ? Array.from(o) : o.slice())), c = c.subarray(8192);
    }
    return "data:image/jpeg;base64," + btoa(r.join(""));
  })(e) : this.imageAttributes.src = a, Ht(this.defaultTransforms) ? this.appliedImageTransforms = ge(this.defaultTransforms()) : oe(this.defaultTransforms) ? this.appliedImageTransforms = ge(this.defaultTransforms) : this.appliedImageTransforms = (function(s) {
    var r = ge({});
    if (s) switch (s) {
      case 2:
        r.flip.horizontal = !0;
        break;
      case 3:
        r.rotate = -180;
        break;
      case 4:
        r.flip.vertical = !0;
        break;
      case 5:
        r.rotate = 90, r.flip.vertical = !0;
        break;
      case 6:
        r.rotate = 90;
        break;
      case 7:
        r.rotate = 90, r.flip.horizontal = !0;
        break;
      case 8:
        r.rotate = -90;
    }
    return r;
  })(n), this.defaultImageTransforms = G(G({}, this.appliedImageTransforms), {}, { flip: G({}, this.appliedImageTransforms.flip) }), this.$nextTick((function() {
    var s = i.$refs.image;
    s && s.complete && ((function(r) {
      return !!r.naturalWidth;
    })(s) ? i.onSuccessLoadImage() : i.onFailLoadImage());
  }));
}, onResizeEnd: function() {
  this.runAutoZoom("resize", { transitions: !0 });
}, onMoveEnd: function() {
  this.runAutoZoom("move", { transitions: !0 });
}, onMove: function(t) {
  var i = this;
  this.transitionsOptions.enabled || this.awaitRender((function() {
    i.coordinates = i.moveAlgorithm(G(G({}, i.getPublicProperties()), {}, { positionRestrictions: ie(i.positionRestrictions, i.visibleArea), coordinates: i.coordinates, event: i.normalizeEvent(t) })), i.onChange();
  }));
}, onResize: function(t) {
  var i = this;
  this.transitionsOptions.enabled || this.stencilSize && !this.autoZoom || this.awaitRender((function() {
    var a = i.sizeRestrictions, e = Math.min(i.coordinates.width, i.coordinates.height, 20 * i.coefficient);
    i.coordinates = i.resizeAlgorithm(G(G({}, i.getPublicProperties()), {}, { positionRestrictions: ie(i.positionRestrictions, i.visibleArea), sizeRestrictions: { maxWidth: Math.min(a.maxWidth, i.visibleArea.width), maxHeight: Math.min(a.maxHeight, i.visibleArea.height), minWidth: Math.max(a.minWidth, e), minHeight: Math.max(a.minHeight, e) }, event: i.normalizeEvent(t) })), i.onChange(), i.ticking = !1;
  }));
}, onManipulateImage: function(t) {
  var i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  if (!this.transitionsOptions.enabled) {
    var a = i.transitions, e = a !== void 0 && a, n = i.normalize, s = n === void 0 || n;
    e && this.enableTransitions();
    var r = $c(G(G({}, this.getPublicProperties()), {}, { event: s ? this.normalizeEvent(t) : t, getAreaRestrictions: this.getAreaRestrictions, imageRestriction: this.imageRestriction, adjustStencil: !this.stencilSize && this.settings.resizeImage.adjustStencil })), c = r.visibleArea, o = r.coordinates;
    this.visibleArea = c, this.coordinates = o, this.runAutoZoom("manipulateImage"), this.onChange(), e && this.debouncedDisableTransitions();
  }
}, onPropsChange: function() {
  this.coordinates = this.applyTransform(this.coordinates, !0), this.onChange(!1);
}, getAreaRestrictions: function() {
  var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, i = t.visibleArea, a = t.type, e = a === void 0 ? "move" : a;
  return this.areaRestrictionsAlgorithm({ boundaries: this.boundaries, imageSize: this.imageSize, imageRestriction: this.imageRestriction, visibleArea: i, type: e });
}, getAspectRatio: function(t) {
  var i, a, e = this.stencilProps, n = e.aspectRatio, s = e.minAspectRatio, r = e.maxAspectRatio;
  if (this.$refs.stencil && this.$refs.stencil.aspectRatios) {
    var c = this.$refs.stencil.aspectRatios();
    i = c.minimum, a = c.maximum;
  }
  if (lt(i) && (i = lt(n) ? s : n), lt(a) && (a = lt(n) ? r : n), !t && (lt(i) || lt(a))) {
    var o = this.getStencilSize(), l = o ? Q(o) : null;
    lt(i) && (i = Qe(l) ? l : void 0), lt(a) && (a = Qe(l) ? l : void 0);
  }
  return { minimum: i, maximum: a };
}, getStencilSize: function() {
  if (this.stencilSize) return t = { currentStencilSize: { width: this.stencilCoordinates.width, height: this.stencilCoordinates.height }, stencilSize: this.stencilSize, boundaries: this.boundaries, coefficient: this.coefficient, coordinates: this.coordinates, aspectRatio: this.getAspectRatio(!0) }, i = t.boundaries, a = t.stencilSize, e = t.aspectRatio, pe(Q(n = Ht(a) ? a({ boundaries: i, aspectRatio: e }) : a), e) && (n = Ct({ sizeRestrictions: { maxWidth: i.width, maxHeight: i.height, minWidth: 0, minHeight: 0 }, width: n.width, height: n.height, aspectRatio: { minimum: e.minimum, maximum: e.maximum } })), (n.width > i.width || n.height > i.height) && (n = Ct({ sizeRestrictions: { maxWidth: i.width, maxHeight: i.height, minWidth: 0, minHeight: 0 }, width: n.width, height: n.height, aspectRatio: { minimum: Q(n), maximum: Q(n) } })), n;
  var t, i, a, e, n;
}, getPublicProperties: function() {
  return { coefficient: this.coefficient, visibleArea: this.visibleArea, coordinates: this.coordinates, boundaries: this.boundaries, sizeRestrictions: this.sizeRestrictions, positionRestrictions: this.positionRestrictions, aspectRatio: this.getAspectRatio(), imageRestriction: this.imageRestriction };
}, defaultCoordinates: function() {
  return G({}, Je);
}, flip: function(t, i) {
  var a = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, e = a.transitions, n = e === void 0 || e;
  if (!this.transitionsActive) {
    n && this.enableTransitions();
    var s = G({}, this.imageTransforms.flip), r = Sc({ flip: { horizontal: t ? !s.horizontal : s.horizontal, vertical: i ? !s.vertical : s.vertical }, previousFlip: s, rotate: this.imageTransforms.rotate, visibleArea: this.visibleArea, coordinates: this.coordinates, imageSize: this.imageSize, positionRestrictions: this.positionRestrictions, sizeRestrictions: this.sizeRestrictions, getAreaRestrictions: this.getAreaRestrictions, aspectRatio: this.getAspectRatio() }), c = r.visibleArea, o = r.coordinates;
    t && (this.appliedImageTransforms.flip.horizontal = !this.appliedImageTransforms.flip.horizontal), i && (this.appliedImageTransforms.flip.vertical = !this.appliedImageTransforms.flip.vertical), this.visibleArea = c, this.coordinates = o, this.onChange(), n && this.debouncedDisableTransitions();
  }
}, rotate: function(t) {
  var i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, a = i.transitions, e = a === void 0 || a;
  if (!this.transitionsActive) {
    e && this.enableTransitions();
    var n = G({}, this.imageSize);
    this.appliedImageTransforms.rotate += t;
    var s = Mc({ visibleArea: this.visibleArea, coordinates: this.coordinates, previousImageSize: n, imageSize: this.imageSize, angle: t, positionRestrictions: this.positionRestrictions, sizeRestrictions: this.sizeRestrictions, getAreaRestrictions: this.getAreaRestrictions, aspectRatio: this.getAspectRatio() }), r = s.visibleArea, c = s.coordinates, o = this.processAutoZoom("rotateImage", r, c);
    r = o.visibleArea, c = o.coordinates, this.visibleArea = r, this.coordinates = c, this.onChange(), e && this.debouncedDisableTransitions();
  }
} }, emits: ["change", "error", "ready"] }, Bc = { key: 0, ref: "canvas", style: { display: "none" } }, Oc = { key: 1, ref: "sourceCanvas", style: { display: "none" } };
Wa.render = function(t, i, a, e, n, s) {
  return d(), j("div", { ref: "cropper", class: s.classes.cropper }, [$("div", { ref: "stretcher", class: s.classes.stretcher }, null, 2), $("div", { class: s.classes.boundaries, style: s.boundariesStyle }, [(d(), j(Bt(a.backgroundWrapperComponent), { class: s.classes.cropperWrapper, "wheel-resize": s.settings.resizeImage.wheel, "touch-resize": s.settings.resizeImage.touch, "touch-move": s.settings.moveImage.touch, "mouse-move": s.settings.moveImage.mouse, onMove: s.onManipulateImage, onResize: s.onManipulateImage }, { default: P((function() {
    return [$("div", { class: s.classes.background, style: s.boundariesStyle }, null, 6), $("div", { class: s.classes.imageWrapper }, [$("img", { ref: "image", crossorigin: n.imageAttributes.crossOrigin, src: n.imageAttributes.src, class: s.classes.image, style: s.imageStyle, onMousedown: i[1] || (i[1] = gt((function() {
    }), ["prevent"])) }, null, 46, ["crossorigin", "src"])], 2), $("div", { class: s.classes.foreground, style: s.boundariesStyle }, null, 6), J((d(), j(Bt(a.stencilComponent), ze({ ref: "stencil", image: s.image, coordinates: n.coordinates, "stencil-coordinates": s.stencilCoordinates, transitions: s.transitionsOptions }, a.stencilProps, { onResize: s.onResize, onResizeEnd: s.onResizeEnd, onMove: s.onMove, onMoveEnd: s.onMoveEnd }), null, 16, ["image", "coordinates", "stencil-coordinates", "transitions", "onResize", "onResizeEnd", "onMove", "onMoveEnd"])), [[mt, n.imageLoaded]]), a.canvas ? (d(), j("canvas", Bc, null, 512)) : k("", !0), a.canvas ? (d(), j("canvas", Oc, null, 512)) : k("", !0)];
  })), _: 1 }, 8, ["class", "wheel-resize", "touch-resize", "touch-move", "mouse-move", "onMove", "onResize"]))], 6)], 2);
};
const Pc = { class: "tc-flex tc-flex-col tc-space-y-4" }, Yc = { class: "tc-bg-gray-200 tc-h-80 tc-flex tc-items-center tc-justify-center tc-w-full tc-max-w-md" }, Lc = { class: "tc-bg-gray-100 tc-flex tc-items-center tc-justify-center tc-p-4" }, Hc = { class: "tc-flex tc-items-center tc-justify-between tc-p-4" }, Wc = {
  __name: "ImageCropper",
  props: {
    width: {
      type: Number,
      default: 150
    },
    height: {
      type: Number,
      default: 150
    }
  },
  emits: ["image"],
  setup(t, { emit: i }) {
    const a = i, e = B({ src: null, type: null }), n = B(null), s = B(null);
    function r(m, f = null) {
      const v = new Uint8Array(m).subarray(0, 4);
      let M = "";
      for (let C = 0; C < v.length; C++)
        M += v[C].toString(16);
      switch (M) {
        case "89504e47":
          return "image/png";
        case "47494638":
          return "image/gif";
        case "ffd8ffe0":
        case "ffd8ffe1":
        case "ffd8ffe2":
        case "ffd8ffe3":
        case "ffd8ffe8":
          return "image/jpeg";
        default:
          return f;
      }
    }
    const c = () => {
      const { canvas: m } = n.value.getResult();
      m.toBlob((f) => {
        a("image", f);
      }, e.value.type);
    }, o = () => {
      e.value = { src: null, type: null };
    }, l = (m) => {
      const { files: f } = m.target;
      if (f && f[0]) {
        e.value.src && URL.revokeObjectURL(e.value.src);
        const v = URL.createObjectURL(f[0]), M = new FileReader();
        M.onload = (C) => {
          e.value = {
            src: v,
            type: r(C.target.result, f[0].type)
          };
        }, M.readAsArrayBuffer(f[0]);
      }
    };
    return Ae(() => {
      e.value.src && URL.revokeObjectURL(e.value.src);
    }), (m, f) => (d(), h("div", Pc, [
      u("div", Yc, [
        e.value.src ? (d(), j(z(Wa), {
          key: 0,
          ref_key: "cropper",
          ref: n,
          canvas: {
            height: t.width,
            width: t.height
          },
          src: e.value.src,
          "stencil-props": {
            handlers: {},
            movable: !1,
            scalable: !1,
            aspectRatio: 1
          },
          class: "cropper",
          "image-restriction": "stencil"
        }, null, 8, ["canvas", "src"])) : k("", !0)
      ]),
      u("div", Lc, [
        u("input", {
          ref_key: "file",
          ref: s,
          accept: "image/*",
          class: "tc-py-3 tc-px-8 tc-text-gray-800",
          type: "file",
          onChange: l
        }, null, 544)
      ]),
      u("div", Hc, [
        $(Et, {
          disabled: !e.value.src,
          type: "gray",
          size: "lg",
          "data-test": "reset-button",
          onClick: o
        }, {
          default: P(() => [...f[0] || (f[0] = [
            _(" Reset ", -1)
          ])]),
          _: 1
        }, 8, ["disabled"]),
        $(Et, {
          disabled: !e.value.src,
          type: "secondary",
          size: "lg",
          "data-test": "save-button",
          onClick: c
        }, {
          default: P(() => [...f[1] || (f[1] = [
            _(" Save ", -1)
          ])]),
          _: 1
        }, 8, ["disabled"])
      ])
    ]));
  }
}, Ld = /* @__PURE__ */ Re(Wc, [["__scopeId", "data-v-7fa3c80a"]]), Ua = /* @__PURE__ */ Symbol("ConfirmDialog");
function Hd() {
  const t = B(!1), i = B("Confirmation"), a = B(""), e = B(null), n = B(null), s = B(null);
  function r(l = "Are you sure?", m = "This operation cannot be undone. Would you like to proceed?", f = null, v = null) {
    return a.value = m, i.value = l, t.value = !0, n.value = f, s.value = v, new Promise((M) => {
      e.value = M;
    });
  }
  function c(l = null) {
    e.value && e.value({ result: !0, option: l }), t.value = !1;
  }
  function o() {
    e.value && e.value(!1, { result: !1, option: null }), t.value = !1;
  }
  xt(Ua, {
    isVisible: t,
    message: a,
    title: i,
    showDialog: r,
    confirm: c,
    cancel: o,
    password: n,
    options: s
  });
}
function Uc() {
  const t = ca(Ua);
  if (!t)
    throw new Error("useConfirmDialog must be used within a provideConfirmDialog");
  return t;
}
const Nc = {
  key: 0,
  class: "tc-fixed tc-inset-0 tc-flex tc-items-center tc-justify-center tc-bg-black tc-bg-opacity-50 tc-z-[9999]"
}, Fc = { class: "tc-bg-white tc-p-8 tc-rounded-lg tc-shadow-md lg:tc-w-1/3 md:tc-w-1/2 sm:tc-w-auto" }, qc = { class: "tc-text-lg tc-font-semibold tc-mb-4" }, Xc = { class: "tc-text-gray-700 tc-mb-6" }, Kc = {
  key: 0,
  class: "tc-mb-3"
}, Zc = {
  key: 1,
  class: "tc-mb-3"
}, Gc = { class: "tc-flex tc-justify-end" }, Wd = {
  __name: "ConfirmDialog",
  setup(t) {
    const i = B(null), a = B(null), { isVisible: e, title: n, message: s, confirm: r, cancel: c, password: o = null, options: l = null } = Uc(), m = nt(() => [
      { label: "Select", value: null },
      ...l.value
    ]), f = () => {
      i.value = null, c();
    }, v = () => {
      i.value = null;
      const M = a.value;
      a.value = null, r(M);
    };
    return (M, C) => (d(), j(Ce, { to: "body" }, [
      z(e) ? (d(), h("div", Nc, [
        u("div", Fc, [
          u("p", qc, S(z(n) || "-"), 1),
          u("p", Xc, S(z(s) || "-"), 1),
          z(o) ? (d(), h("p", Kc, [
            $(Ts, {
              modelValue: i.value,
              "onUpdate:modelValue": C[0] || (C[0] = (V) => i.value = V),
              "data-test": "confirm-password"
            }, null, 8, ["modelValue"])
          ])) : k("", !0),
          z(l) ? (d(), h("p", Zc, [
            $(Br, {
              modelValue: a.value,
              "onUpdate:modelValue": C[1] || (C[1] = (V) => a.value = V),
              options: m.value,
              "data-test": "options"
            }, null, 8, ["modelValue", "options"])
          ])) : k("", !0),
          u("div", Gc, [
            $(Et, {
              type: "gray",
              class: "tc-px-4 tc-py-2 tc-mr-2",
              "data-test": "cancel-delete",
              onClick: f
            }, {
              default: P(() => [...C[2] || (C[2] = [
                _(" Cancel ", -1)
              ])]),
              _: 1
            }),
            $(Et, {
              type: "danger",
              "data-test": "confirm-delete",
              disabled: z(o) !== i.value || z(l) && a.value === null,
              onClick: v
            }, {
              default: P(() => [...C[3] || (C[3] = [
                _(" Confirm ", -1)
              ])]),
              _: 1
            }, 8, ["disabled"])
          ])
        ])
      ])) : k("", !0)
    ]));
  }
}, Qc = { class: "copy-container" }, Jc = {
  key: 0,
  class: "tc-fixed tc-left-1/2 tc-top-1/2 -tc-translate-x-1/2 -tc-translate-y-1/2 tc-z-50"
}, Ud = {
  __name: "CopyText",
  props: {
    value: {
      type: [String, Number],
      required: !0
    },
    timeout: {
      type: String,
      required: !1,
      default: 800
    },
    successMessage: {
      type: String,
      required: !1,
      default: "Copied"
    }
  },
  setup(t) {
    const i = t, a = B(!1);
    let e = null;
    const n = nt(() => {
      if (a.value) {
        const c = Number(i.timeout);
        e = setTimeout(() => a.value = !1, c);
      }
      return a.value;
    }), s = nt(() => i.successMessage), r = () => {
      const c = document.createElement("textarea");
      c.value = i.value, c.setAttribute("readonly", "readonly"), c.style.position = "absolute", c.style.left = "-9999px", document.body.appendChild(c), c.select(), a.value = document.execCommand("copy"), document.body.removeChild(c);
    };
    return la(() => {
      i.timeout && clearTimeout(e);
    }), (c, o) => (d(), h("span", Qc, [
      u("a", {
        class: "clickable",
        href: "#",
        onClick: gt(r, ["prevent"])
      }, [
        X(c.$slots, "default", {}, () => [
          $(z(Ni), {
            class: "-tc-ml-0.5 tc-size-5 tc-text-gray-400",
            "aria-hidden": "true"
          })
        ])
      ]),
      (d(), j(Ce, { to: "body" }, [
        n.value ? (d(), h("div", Jc, [
          $(fa, { message: s.value }, null, 8, ["message"])
        ])) : k("", !0)
      ]))
    ]));
  }
}, _c = { class: "tc-relative tc-inline-block" }, tl = { class: "tc-flex tc-items-center" }, Nd = {
  __name: "ToolTip",
  props: {
    text: {
      type: String,
      required: !1,
      default: () => null
    },
    position: {
      type: String,
      default: "top",
      validator: (t) => ["top", "bottom", "left", "right"].includes(t)
    }
  },
  setup(t) {
    const i = t, a = B(!1), e = nt(() => {
      switch (i.position) {
        case "bottom":
          return "tc-top-full tc-mt-2 tc-left-1/2 -tc-translate-x-1/2";
        case "left":
          return "tc-right-full tc-mr-2 tc-top-1/2 -tc-translate-y-1/2";
        case "right":
          return "tc-left-full tc-ml-2 tc-top-1/2 -tc-translate-y-1/2";
        default:
          return "tc-bottom-full tc-mb-2 tc-left-1/2 -tc-translate-x-1/2";
      }
    });
    return (n, s) => (d(), h("div", _c, [
      u("div", tl, [
        X(n.$slots, "default"),
        u("div", {
          class: "tc-relative tc-flex tc-items-center",
          onMouseenter: s[0] || (s[0] = (r) => a.value = !0),
          onMouseleave: s[1] || (s[1] = (r) => a.value = !1)
        }, [
          X(n.$slots, "icon", {}, () => [
            $(z(Fi), { class: "tc-w-5 tc-h-5 tc-ml-2 tc-text-tonik-purple tc-cursor-pointer" })
          ]),
          a.value ? (d(), h("div", {
            key: 0,
            class: I([
              "tc-absolute tc-z-10 tc-bg-gray-800 tc-text-white tc-text-sm tc-rounded tc-p-3 tc-whitespace-nowrap tc-transition-opacity tc-duration-300",
              e.value
            ])
          }, [
            _(S(t.text) + " ", 1),
            X(n.$slots, "html")
          ], 2)) : k("", !0)
        ], 32)
      ])
    ]));
  }
}, el = { class: "tc-relative tc-m-auto tc-text-black" }, al = {
  key: 0,
  class: "tc-absolute tc-top-0 tc-left-5 tc-h-full"
}, Fd = {
  __name: "RoleIcon",
  props: {
    isEmployer: {
      type: Boolean,
      default: !1
    }
  },
  setup(t) {
    return (i, a) => (d(), h("div", el, [
      $(z(qi), {
        class: "tc-size-6 tc-text-black",
        "aria-hidden": "true"
      }),
      t.isEmployer ? (d(), h("div", al, [...a[0] || (a[0] = [
        u("span", { class: "tc-font-bold" }, "e", -1)
      ])])) : k("", !0)
    ]));
  }
}, il = { class: "tc-m-auto tc-flex tc-flex-col tc-items-center" }, sl = { class: "tc-text-green-2" }, nl = { class: "tc-text-sm tc-uppercase tc-font-semibold" }, ol = { class: "tc-text-tendo-blue" }, rl = { class: "tc-text-sm tc-uppercase tc-font-semibold" }, cl = { class: "tc-text-error" }, ll = { class: "tc-text-sm tc-uppercase tc-font-semibold" }, qd = {
  __name: "StatusIcon",
  props: {
    status: {
      type: String,
      default: "pending"
    }
  },
  setup(t) {
    return (i, a) => (d(), h("div", il, [
      t.status === "pending" ? (d(), h(Y, { key: 0 }, [
        a[0] || (a[0] = u("div", { class: "tc-size-6 tc-text-green-2 tc-fill-green-2" }, [
          u("svg", {
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 384 512"
          }, [
            u("path", { d: "M32 0C14.3 0 0 14.3 0 32S14.3 64 32 64V75c0 42.4 16.9 83.1 46.9 113.1L146.7 256 78.9 323.9C48.9 353.9 32 394.6 32 437v11c-17.7 0-32 14.3-32 32s14.3 32 32 32H64 320h32c17.7 0 32-14.3 32-32s-14.3-32-32-32V437c0-42.4-16.9-83.1-46.9-113.1L237.3 256l67.9-67.9c30-30 46.9-70.7 46.9-113.1V64c17.7 0 32-14.3 32-32s-14.3-32-32-32H320 64 32zM288 437v11H96V437c0-25.5 10.1-49.9 28.1-67.9L192 301.3l67.9 67.9c18 18 28.1 42.4 28.1 67.9z" })
          ])
        ], -1)),
        u("div", sl, [
          u("span", nl, S(t.status), 1)
        ])
      ], 64)) : t.status === "complete" ? (d(), h(Y, { key: 1 }, [
        $(z(Xi), {
          class: "tc-size-6 tc-text-tendo-blue",
          "aria-hidden": "true"
        }),
        u("div", ol, [
          u("span", rl, S(t.status), 1)
        ])
      ], 64)) : t.status === "cancelled" ? (d(), h(Y, { key: 2 }, [
        $(z(Ki), {
          class: "tc-size-6 tc-text-error",
          "aria-hidden": "true"
        }),
        u("div", cl, [
          u("span", ll, S(t.status), 1)
        ])
      ], 64)) : k("", !0)
    ]));
  }
}, dl = { class: "tc-relative tc-m-auto tc-text-black" }, ul = { class: "tc-size-6 tc-text-black tc-fill-black" }, hl = {
  key: 0,
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 448 512"
}, ml = {
  key: 1,
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 640 512"
}, fl = {
  key: 2,
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 576 512"
}, pl = {
  key: 3,
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 512 512"
}, Xd = {
  __name: "EmployerRoleIcon",
  props: {
    role: {
      type: String,
      default: "manager"
    }
  },
  setup(t) {
    return (i, a) => (d(), h("div", dl, [
      u("div", ul, [
        t.role === "manager" ? (d(), h("svg", hl, [...a[0] || (a[0] = [
          u("path", { d: "M96 128a128 128 0 1 0 256 0A128 128 0 1 0 96 128zm94.5 200.2l18.6 31L175.8 483.1l-36-146.9c-2-8.1-9.8-13.4-17.9-11.3C51.9 342.4 0 405.8 0 481.3c0 17 13.8 30.7 30.7 30.7H162.5c0 0 0 0 .1 0H168 280h5.5c0 0 0 0 .1 0H417.3c17 0 30.7-13.8 30.7-30.7c0-75.5-51.9-138.9-121.9-156.4c-8.1-2-15.9 3.3-17.9 11.3l-36 146.9L238.9 359.2l18.6-31c6.4-10.7-1.3-24.2-13.7-24.2H224 204.3c-12.4 0-20.1 13.6-13.7 24.2z" }, null, -1)
        ])])) : t.role === "collection" ? (d(), h("svg", ml, [...a[1] || (a[1] = [
          u("path", { d: "M96 128a128 128 0 1 1 256 0A128 128 0 1 1 96 128zM0 482.3C0 383.8 79.8 304 178.3 304h91.4C368.2 304 448 383.8 448 482.3c0 16.4-13.3 29.7-29.7 29.7H29.7C13.3 512 0 498.7 0 482.3zM609.3 512H471.4c5.4-9.4 8.6-20.3 8.6-32v-8c0-60.7-27.1-115.2-69.8-151.8c2.4-.1 4.7-.2 7.1-.2h61.4C567.8 320 640 392.2 640 481.3c0 17-13.8 30.7-30.7 30.7zM432 256c-31 0-59-12.6-79.3-32.9C372.4 196.5 384 163.6 384 128c0-26.8-6.6-52.1-18.3-74.3C384.3 40.1 407.2 32 432 32c61.9 0 112 50.1 112 112s-50.1 112-112 112z" }, null, -1)
        ])])) : t.role === "employee_profile" ? (d(), h("svg", fl, [...a[2] || (a[2] = [
          u("path", { d: "M528 160V416c0 8.8-7.2 16-16 16H320c0-44.2-35.8-80-80-80H176c-44.2 0-80 35.8-80 80H64c-8.8 0-16-7.2-16-16V160H528zM64 32C28.7 32 0 60.7 0 96V416c0 35.3 28.7 64 64 64H512c35.3 0 64-28.7 64-64V96c0-35.3-28.7-64-64-64H64zM272 256a64 64 0 1 0 -128 0 64 64 0 1 0 128 0zm104-48c-13.3 0-24 10.7-24 24s10.7 24 24 24h80c13.3 0 24-10.7 24-24s-10.7-24-24-24H376zm0 96c-13.3 0-24 10.7-24 24s10.7 24 24 24h80c13.3 0 24-10.7 24-24s-10.7-24-24-24H376z" }, null, -1)
        ])])) : t.role === "reward_manager" ? (d(), h("svg", pl, [...a[3] || (a[3] = [
          u("path", { d: "M512 80c0 18-14.3 34.6-38.4 48c-29.1 16.1-72.5 27.5-122.3 30.9c-3.7-1.8-7.4-3.5-11.3-5C300.6 137.4 248.2 128 192 128c-8.3 0-16.4 .2-24.5 .6l-1.1-.6C142.3 114.6 128 98 128 80c0-44.2 86-80 192-80S512 35.8 512 80zM160.7 161.1c10.2-.7 20.7-1.1 31.3-1.1c62.2 0 117.4 12.3 152.5 31.4C369.3 204.9 384 221.7 384 240c0 4-.7 7.9-2.1 11.7c-4.6 13.2-17 25.3-35 35.5c0 0 0 0 0 0c-.1 .1-.3 .1-.4 .2l0 0 0 0c-.3 .2-.6 .3-.9 .5c-35 19.4-90.8 32-153.6 32c-59.6 0-112.9-11.3-148.2-29.1c-1.9-.9-3.7-1.9-5.5-2.9C14.3 274.6 0 258 0 240c0-34.8 53.4-64.5 128-75.4c10.5-1.5 21.4-2.7 32.7-3.5zM416 240c0-21.9-10.6-39.9-24.1-53.4c28.3-4.4 54.2-11.4 76.2-20.5c16.3-6.8 31.5-15.2 43.9-25.5V176c0 19.3-16.5 37.1-43.8 50.9c-14.6 7.4-32.4 13.7-52.4 18.5c.1-1.8 .2-3.5 .2-5.3zm-32 96c0 18-14.3 34.6-38.4 48c-1.8 1-3.6 1.9-5.5 2.9C304.9 404.7 251.6 416 192 416c-62.8 0-118.6-12.6-153.6-32C14.3 370.6 0 354 0 336V300.6c12.5 10.3 27.6 18.7 43.9 25.5C83.4 342.6 135.8 352 192 352s108.6-9.4 148.1-25.9c7.8-3.2 15.3-6.9 22.4-10.9c6.1-3.4 11.8-7.2 17.2-11.2c1.5-1.1 2.9-2.3 4.3-3.4V304v5.7V336zm32 0V304 278.1c19-4.2 36.5-9.5 52.1-16c16.3-6.8 31.5-15.2 43.9-25.5V272c0 10.5-5 21-14.9 30.9c-16.3 16.3-45 29.7-81.3 38.4c.1-1.7 .2-3.5 .2-5.3zM192 448c56.2 0 108.6-9.4 148.1-25.9c16.3-6.8 31.5-15.2 43.9-25.5V432c0 44.2-86 80-192 80S0 476.2 0 432V396.6c12.5 10.3 27.6 18.7 43.9 25.5C83.4 438.6 135.8 448 192 448z" }, null, -1)
        ])])) : k("", !0)
      ])
    ]));
  }
}, vl = { class: "tc-flex tc-items-center tc-space-x-2 tc-text-base tc-text-gray-700" }, Kd = {
  __name: "CountdownComponent",
  props: {
    seconds: {
      type: Number,
      default: 30
    }
  },
  emits: ["reload"],
  setup(t, { emit: i }) {
    const a = t, e = i, n = B(a.seconds), s = B(!1);
    let r = null;
    function c() {
      r || (r = setInterval(() => {
        n.value > 0 ? n.value-- : (n.value = a.seconds, e("reload"));
      }, 1e3));
    }
    function o() {
      clearInterval(r), r = null;
    }
    function l() {
      s.value = !s.value, s.value ? c() : o();
    }
    return la(() => {
      o();
    }), (m, f) => (d(), h("div", vl, [
      u("span", null, "Page will be reloaded after " + S(n.value) + " sec.", 1),
      $(Et, {
        size: "sm",
        onClick: l
      }, {
        default: P(() => [
          (d(), j(Bt(s.value ? z(Vi) : z(Di)), { class: "tc-w-4 tc-h-4" }))
        ]),
        _: 1
      }),
      $(Et, {
        size: "sm",
        onClick: f[0] || (f[0] = (v) => e("reload"))
      }, {
        default: P(() => [
          $(z(Ei), { class: "tc-w-4 tc-h-4" })
        ]),
        _: 1
      })
    ]));
  }
}, gl = "tc-font-semibold tc-rounded-md tc-inline-flex tc-items-center", Zd = {
  __name: "Badge",
  props: {
    size: {
      type: String,
      default: "sm"
    },
    color: {
      type: String,
      default: "default"
    }
  },
  setup(t) {
    const i = {
      xs: "tc-text-[10px] tc-px-1 tc-py-0.5",
      sm: "tc-text-xs tc-px-2 tc-py-0.5",
      md: "tc-text-sm tc-px-2.5 tc-py-1",
      lg: "tc-text-base tc-px-3 tc-py-1.5",
      xl: "tc-text-lg tc-px-4 tc-py-2"
    }, a = {
      default: "tc-bg-gray-500 tc-text-white",
      purple: "tc-bg-tonik-purple tc-text-white",
      blue: "tc-bg-tendo-blue tc-text-white",
      white: "tc-bg-gray-300 tc-text-black",
      black: "tc-bg-black tc-text-white",
      gray: "tc-bg-gray-600 tc-text-white",
      light: "tc-bg-gray-300 tc-text-black",
      success: "tc-bg-green-600 tc-text-white",
      warning: "tc-bg-yellow-500 tc-text-white",
      danger: "tc-bg-red-600 tc-text-white",
      error: "tc-bg-red-700 tc-text-white",
      info: "tc-bg-blue-400 tc-text-white",
      primary: "tc-bg-indigo-600 tc-text-white",
      secondary: "tc-bg-pink-500 tc-text-white",
      accent: "tc-bg-fuchsia-500 tc-text-white",
      transparent: "tc-bg-transparent tc-border tc-border-gray-400 tc-text-gray-700"
    };
    return (e, n) => (d(), h("span", {
      class: I([
        gl,
        i[t.size] || i.sm,
        a[t.color] || a.default
      ])
    }, [
      X(e.$slots, "default"),
      X(e.$slots, "icon", { class: "tc-ml-2" })
    ], 2));
  }
}, yl = { class: "sm:tc-hidden" }, bl = {
  id: "tabs",
  class: "tc-block tc-w-full tc-rounded-md tc-border-gray-300 tc-py-2 tc-pl-3 tc-pr-10 tc-text-base focus:tc-border-tp-primary focus:tc-outline-none focus:tc-ring-tp-primary sm:tc-text-sm",
  name: "tabs"
}, xl = ["selected"], wl = { class: "tc-hidden sm:tc-block" }, kl = { class: "tc-border-b tc-border-gray-200" }, $l = {
  "aria-label": "Tabs",
  class: "-tc-mb-px tc-flex tc-space-x-8"
}, Ml = ["aria-current"], Gd = {
  __name: "TabsComponent",
  props: {
    tabs: {
      type: Array,
      default: () => []
    },
    active: {
      type: String,
      default: null
    }
  },
  setup(t) {
    return (i, a) => (d(), h("div", null, [
      u("div", yl, [
        a[0] || (a[0] = u("label", {
          class: "tc-sr-only",
          for: "tabs"
        }, "Select a tab", -1)),
        u("select", bl, [
          (d(!0), h(Y, null, K(t.tabs, (e) => (d(), h("option", {
            key: e.name,
            selected: e.id === t.active
          }, S(e.name), 9, xl))), 128))
        ])
      ]),
      u("div", wl, [
        u("div", kl, [
          u("nav", $l, [
            (d(!0), h(Y, null, K(t.tabs, (e) => (d(), h("a", {
              key: e.name,
              "aria-current": e.current ? "page" : void 0,
              class: I([[e.id === t.active ? "tc-border-tp-primary tc-text-tp-primary" : "tc-border-transparent tc-text-gray-500 hover:tc-border-gray-300 hover:tc-text-gray-700", "tc-whitespace-nowrap tc-border-b-2 tc-py-4 tc-px-1 tc-text-sm tc-font-medium"], "tc-cursor-pointer"])
            }, S(e.name), 11, Ml))), 128))
          ])
        ])
      ])
    ]));
  }
}, Sl = { class: "tc-flex tc-items-center tc-justify-between tc-border-t tc-border-gray-200 tc-bg-white tc-px-4 tc-py-3 sm:tc-px-6" }, Al = { class: "sm:tc-flex sm:tc-flex-1 sm:tc-items-center sm:tc-justify-between" }, zl = {
  key: 0,
  class: "tc-text-basic tc-text-gray-700"
}, Cl = { "data-test": "pagination-from" }, Rl = { "data-test": "pagination-to" }, Tl = { "data-test": "pagination-total" }, Vl = {
  "aria-label": "Pagination",
  class: "tc-isolate tc-inline-flex -tc-space-x-px tc-rounded-md tc-text-xs tc-justify-center tc-items-center"
}, Dl = { class: "tc-px-3 tc-justify-center tc-uppercase" }, El = ["disabled"], jl = { class: "tc-pl-3 tc-justify-center tc-inline-flex" }, Il = ["value", "max"], Bl = { class: "tc-px-3 tc-justify-center tc-font-normal tc-text-xs" }, Ol = { class: "tc-font-semibold" }, Pl = { class: "tc-px-3 tc-justify-center tc-uppercase" }, Yl = ["disabled"], sa = {
  __name: "TablePagination",
  props: {
    pagination: {
      type: Object,
      required: !0,
      default: () => ({
        current_page: 1,
        last_page: 1,
        to: 0,
        from: 0,
        total: 0,
        has_prev: !1,
        has_next: !1
      })
    },
    showResults: {
      type: Boolean,
      default: !0
    }
  },
  emits: ["page"],
  setup(t, { emit: i }) {
    const a = i, e = t, n = () => {
      a("page", e.pagination.current_page - 1);
    }, s = () => {
      a("page", e.pagination.current_page + 1);
    }, r = (c) => {
      a("page", c);
    };
    return (c, o) => (d(), h("div", Sl, [
      u("div", Al, [
        u("div", null, [
          t.showResults ? (d(), h("p", zl, [
            o[4] || (o[4] = _(" Showing " + S(" ") + " ", -1)),
            u("span", Cl, S(t.pagination?.from || 0), 1),
            o[5] || (o[5] = _(" " + S(" ") + " - " + S(" ") + " ", -1)),
            u("span", Rl, S(t.pagination?.to || 0), 1),
            o[6] || (o[6] = _(" " + S(" ") + " of " + S(" ") + " ", -1)),
            u("span", Tl, S(t.pagination?.total || 0), 1),
            o[7] || (o[7] = _(" " + S(" ") + " results ", -1))
          ])) : k("", !0)
        ]),
        u("div", null, [
          u("nav", Vl, [
            u("div", Dl, [
              u("button", {
                "data-test": "pagination-prev-button",
                disabled: !t.pagination.has_prev,
                class: "tc-relative tc-inline-flex tc-uppercase tc-font-semibold tc-text-xs tc-text-gray-700 hover:tc-text-gray-400",
                onClick: o[0] || (o[0] = (l) => n())
              }, [
                $(z(Zi), {
                  "aria-hidden": "true",
                  class: "tc-h-3 tc-w-3 tc-mr-2"
                }),
                o[8] || (o[8] = u("span", null, "Previous", -1))
              ], 8, El)
            ]),
            o[11] || (o[11] = u("div", { class: "tc-text-gray-300" }, " | ", -1)),
            u("div", jl, [
              u("input", {
                type: "number",
                value: t.pagination.current_page,
                min: 1,
                max: t.pagination.last_page,
                "data-test": "pagination-select-page",
                class: "tc-justify-center tc-block tc-w-16 tc-text-center tc-px-2 tc-py-1 tc-text-sm tc-border tc-border-gray-300 tc-rounded-md focus:tc-outline-none focus:tc-ring-2 focus:tc-ring-blue-500 focus:tc-border-blue-500",
                onChange: o[1] || (o[1] = (l) => r(l.target.value)),
                onKeyup: o[2] || (o[2] = na((l) => r(l.target.value), ["enter"]))
              }, null, 40, Il)
            ]),
            u("div", Bl, [
              o[9] || (o[9] = _(" out of ", -1)),
              u("span", Ol, S(t.pagination.last_page), 1)
            ]),
            o[12] || (o[12] = u("div", { class: "tc-text-gray-300" }, " | ", -1)),
            u("div", Pl, [
              u("button", {
                "data-test": "pagination-next-button",
                disabled: !t.pagination.has_next,
                class: "tc-relative tc-inline-flex tc-items-center tc-uppercase tc-font-semibold tc-text-xs tc-text-gray-700 hover:tc-text-gray-400",
                onClick: o[3] || (o[3] = (l) => s())
              }, [
                o[10] || (o[10] = u("span", null, "Next", -1)),
                $(z(Gi), {
                  "aria-hidden": "true",
                  class: "tc-h-3 tc-w-3 tc-ml-2"
                })
              ], 8, Yl)
            ])
          ])
        ])
      ])
    ]));
  }
}, Ll = { class: "tc-py-1" }, Hl = ["onClick"], Wl = {
  __name: "DropDownActions",
  props: {
    actions: {
      type: [Function, Array],
      required: !0
    },
    position: {
      type: String,
      default: "left"
    },
    buttonClass: {
      type: String,
      default: ""
    },
    isDisabled: {
      type: Boolean,
      default: !1
    },
    item: {
      type: [Object, Number, String],
      default: () => null
    }
  },
  setup(t) {
    const i = t, a = nt(() => {
      const n = typeof i.actions == "function" ? i.actions(i.item) : i.actions;
      return Array.isArray(n) ? n.filter((s) => s.show !== !1) : [];
    }), e = (n, s) => {
      n.disabled || (n.$click?.(i.item), s());
    };
    return (n, s) => a.value.length > 0 ? (d(), j(z(da), {
      key: 0,
      as: "div",
      class: "tc-relative tc-inline-block tc-text-left"
    }, {
      default: P(() => [
        u("div", null, [
          $(z(ua), {
            class: I(["tc-flex tc-items-center tc-rounded-full tc-bg-gray-100 tc-text-gray-400 hover:tc-text-gray-600 focus:tc-outline-none focus:tc-ring-2 focus:tc-ring-indigo-500 focus:tc-ring-offset-2 focus:tc-ring-offset-gray-100", t.buttonClass]),
            disabled: t.isDisabled
          }, {
            default: P(() => [
              s[0] || (s[0] = u("span", { class: "tc-sr-only" }, "Open options", -1)),
              X(n.$slots, "icon", {}, () => [
                $(z(Qi), {
                  class: "tc-size-5 tc-text-tonik-purple",
                  "aria-hidden": "true"
                })
              ], !0)
            ]),
            _: 3
          }, 8, ["class", "disabled"])
        ]),
        $(ce, { name: "dropdown" }, {
          default: P(() => [
            $(z(ha), {
              class: I(["tc-absolute tc-right-0 tc-z-50 tc-mt-2 tc-w-56 tc-origin-top-right tc-rounded-md tc-bg-white tc-shadow-lg tc-ring-1 tc-ring-black tc-ring-opacity-5 focus:tc-outline-none", t.position === "left" ? "tc-right-0" : "tc-left-0"])
            }, {
              default: P(() => [
                u("div", Ll, [
                  (d(!0), h(Y, null, K(a.value, (r, c) => (d(), j(z(ma), {
                    key: c,
                    disabled: r.disabled
                  }, {
                    default: P(({ active: o, close: l, disabled: m }) => [
                      u("a", {
                        class: I([
                          m ? "tc-opacity-50 tc-cursor-not-allowed tc-pointer-events-none" : o ? "tc-bg-gray-100 tc-text-gray-900" : "tc-text-gray-700",
                          "tc-block tc-px-4 tc-py-2 tc-text-sm tc-cursor-pointer"
                        ]),
                        onClick: gt((f) => !r.disabled && e(r, l), ["stop", "prevent"])
                      }, S(r.label), 11, Hl)
                    ]),
                    _: 2
                  }, 1032, ["disabled"]))), 128))
                ])
              ]),
              _: 1
            }, 8, ["class"])
          ]),
          _: 1
        })
      ]),
      _: 3
    })) : k("", !0);
  }
}, Ul = /* @__PURE__ */ Re(Wl, [["__scopeId", "data-v-c3ff6722"]]), Nl = ["data-test"], Fl = {
  __name: "TableNumbering",
  props: {
    idx: {
      type: Number,
      required: !0
    },
    pagination: {
      type: Object,
      required: !0
    },
    reverse: {
      type: Boolean,
      default: !1
    },
    dataTest: {
      type: String,
      required: !0
    }
  },
  setup(t) {
    const i = nt(() => {
      const { total: n = 0 } = e.pagination || {}, s = a.value + e.idx;
      return e.reverse ? n - s + 1 : s;
    }), a = nt(() => {
      const { current_page: n = 1, per_page: s = 1 } = e.pagination || {};
      return (n - 1) * s + 1;
    }), e = t;
    return (n, s) => (d(), h("span", {
      class: "text-base",
      "data-test": "batch-item-" + t.idx
    }, S(i.value), 9, Nl));
  }
}, ql = { class: "overflow-x-auto" }, Xl = { class: "tc-mt-8 tc-flow-root" }, Kl = { class: "tc-inline-block tc-min-w-full tc-py-2 tc-min-h-[300px] tc-align-middle" }, Zl = { class: "tc-min-h-[300px]" }, Gl = { key: 0 }, Ql = {
  class: "tc-min-w-full tc-divide-y tc-divide-gray-200",
  "data-test": "table"
}, Jl = { class: "tc-bg-gray-300 tc-text-gray-500 tc-text-sm" }, _l = {
  key: 0,
  class: "tc-py-2.5"
}, td = { key: 1 }, ed = { key: 2 }, ad = { class: "tc-divide-y tc-divide-gray-200" }, id = ["data-test"], sd = {
  key: 0,
  class: "tc-whitespace-nowrap tc-text-center tc-py-4 tc-text-sm tc-font-medium tc-text-gray-900"
}, nd = {
  key: 1,
  class: "tc-whitespace-nowrap tc-text-center tc-py-4 tc-text-sm tc-font-medium tc-text-gray-900"
}, od = {
  key: 2,
  class: "tc-relative tc-whitespace-nowrap tc-py-4 tc-text-sm tc-font-medium sm:tc-pr-0"
}, rd = { key: 1 }, Qd = {
  __name: "TableComponent",
  props: {
    numerate: {
      type: Boolean,
      default: !0
    },
    goPage: {
      required: !1,
      type: Function,
      default: () => null
    },
    showPagination: {
      type: Boolean,
      default: !0
    },
    batchActions: {
      type: Array,
      default: null
    },
    itemActions: {
      type: Array,
      default: null
    },
    dataTest: {
      type: String,
      required: !0
    }
  },
  setup(t, { expose: i }) {
    const a = Se({
      batchList: [],
      batchAll: !1,
      pagination: {},
      loading: !1,
      data: []
    }), e = t, n = (v) => {
      v ? a.batchList = a.data : a.batchList = [];
    }, s = (v) => {
      e.goPage(v);
    }, r = () => a.pagination?.current_page ?? 1, c = (v) => {
      const M = a.data.findIndex((C) => C.id === v.id);
      M !== -1 && (a.data[M] = { ...a.data[M], ...v });
    }, o = () => a.data, l = (v) => {
      const { data: M = [], current_page: C = 1, from: V = 0, per_page: N = 30, to: et = 0, total: U = 0, last_page: H = 1 } = v;
      a.data = M, e.showPagination && (a.pagination = {
        has_next: C < H,
        has_prev: C >= 2,
        current_page: C,
        from: V,
        to: et,
        per_page: N,
        total: U,
        last_page: H
      });
    }, m = (v) => a.batchList.some((M) => M.id === v), f = (v) => {
      m(v.id) ? a.batchList = a.batchList.filter((M) => M.id !== v.id) : a.batchList.push(v), a.batchList.length > 0 && (a.batchAll = a.batchList.length === a.data.length);
    };
    return i({
      setData: l,
      getData: o,
      updateRecordById: c,
      setPage: s,
      getCurrentPage: r
    }), (v, M) => (d(), h("div", ql, [
      u("div", Xl, [
        u("div", Kl, [
          u("div", Zl, [
            t.showPagination ? (d(), h("div", Gl, [
              $(sa, {
                pagination: a.pagination,
                onPage: t.goPage
              }, null, 8, ["pagination", "onPage"])
            ])) : k("", !0),
            u("table", Ql, [
              u("thead", Jl, [
                u("tr", null, [
                  t.batchActions ? (d(), h("th", _l, [
                    $(Ne, {
                      modelValue: a.batchAll,
                      "onUpdate:modelValue": M[0] || (M[0] = (C) => a.batchAll = C),
                      "data-test": "checkbox-batch-all" + t.dataTest,
                      type: "checkbox",
                      onClicked: n
                    }, null, 8, ["modelValue", "data-test"])
                  ])) : k("", !0),
                  t.numerate ? (d(), h("th", td, " No. ")) : k("", !0),
                  X(v.$slots, "headers"),
                  t.itemActions ? (d(), h("th", ed, " Actions ")) : k("", !0)
                ])
              ]),
              u("tbody", ad, [
                X(v.$slots, "rows"),
                (d(!0), h(Y, null, K(a.data, (C, V) => (d(), h("tr", {
                  key: V,
                  "data-test": "row-index-" + V
                }, [
                  t.batchActions ? (d(), h("td", sd, [
                    $(Ne, {
                      "data-test": "batch-list-" + V,
                      value: m(C.id),
                      type: "checkbox",
                      "onUpdate:modelValue": (N) => f(C)
                    }, null, 8, ["data-test", "value", "onUpdate:modelValue"])
                  ])) : k("", !0),
                  t.numerate ? (d(), h("td", nd, [
                    $(Fl, {
                      pagination: a.pagination,
                      idx: V,
                      "data-test": "numbering"
                    }, null, 8, ["pagination", "idx"])
                  ])) : k("", !0),
                  X(v.$slots, "columns", {
                    item: C,
                    class: "tc-text-center tc-text-sm"
                  }),
                  t.itemActions ? (d(), h("td", od, [
                    $(Ul, {
                      actions: t.itemActions,
                      item: C
                    }, null, 8, ["actions", "item"])
                  ])) : k("", !0)
                ], 8, id))), 128))
              ])
            ]),
            t.showPagination ? (d(), h("div", rd, [
              $(sa, {
                pagination: a.pagination,
                "show-results": !1,
                onPage: t.goPage
              }, null, 8, ["pagination", "onPage"])
            ])) : k("", !0)
          ])
        ])
      ])
    ]));
  }
}, Jd = {
  __name: "TableSort",
  props: {
    sort: {
      type: String,
      required: !0
    },
    dir: {
      type: String,
      required: !0
    },
    active: {
      type: Boolean,
      default: !1,
      required: !1
    }
  },
  emits: ["sort"],
  setup(t, { emit: i }) {
    const a = t, e = nt(() => a.active), n = i, s = () => {
      n("sort", { sort: a.sort, dir: a.dir === "asc" ? "desc" : "asc" });
    };
    return (r, c) => (d(), h("span", {
      class: "tc-cursor-pointer tc-group tc-inline-flex",
      onClick: c[0] || (c[0] = (o) => s())
    }, [
      X(r.$slots, "default"),
      u("span", {
        class: I([
          "tc-ml-2 tc-flex-none tc-rounded",
          { "tc-bg-tonik-purple tc-text-white": e.value, "tc-bg-gray-100 tc-text-gray-900": e.value }
        ])
      }, [
        a.dir === "asc" ? (d(), j(z(Ji), {
          key: 0,
          "aria-hidden": "true",
          class: "tc-h-5 tc-w-5"
        })) : k("", !0),
        a.dir === "desc" ? (d(), j(z(_i), {
          key: 1,
          "aria-hidden": "true",
          class: "tc-h-5 tc-w-5"
        })) : k("", !0)
      ], 2)
    ]));
  }
};
export {
  fa as AlertDialog,
  Zd as Badge,
  Yd as ChartComponent,
  Wd as ConfirmDialog,
  Ud as CopyText,
  Kd as CountdownComponent,
  Ed as DatePicker,
  jd as DatePrevNextPicker,
  Id as DateRangePicker,
  Bd as DownloadButton,
  Ul as DropDownActions,
  Xd as EmployerRoleIcon,
  Et as FormButton,
  Ld as ImageCropper,
  Ne as InputCheckbox,
  zd as InputCheckboxGroup,
  Rd as InputCopy,
  Dd as InputCurrency,
  Md as InputEmail,
  $d as InputNumber,
  Sd as InputPhoneNumber,
  Cd as InputRadio,
  Br as InputSelect,
  Ad as InputSwitch,
  Ts as InputText,
  Td as InputTextarea,
  Vd as InputUrl,
  Pd as ModalPopup,
  Fd as RoleIcon,
  qd as StatusIcon,
  Od as StepBar,
  Qd as TableComponent,
  sa as TablePagination,
  Jd as TableSort,
  Gd as TabsComponent,
  Xe as TimePicker,
  Nd as ToolTip,
  Hd as provideConfirmDialog,
  Uc as useConfirmDialog
};
