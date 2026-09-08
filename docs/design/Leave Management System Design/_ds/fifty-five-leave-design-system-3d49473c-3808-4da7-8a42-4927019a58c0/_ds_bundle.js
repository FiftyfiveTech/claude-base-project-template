/* @ds-bundle: {"format":4,"namespace":"FiftyFiveLeaveDesignSystem_3d4947","components":[{"name":"ApprovalQueueRow","sourcePath":"components/data/ApprovalQueueRow.jsx"},{"name":"Avatar","sourcePath":"components/data/Avatar.jsx"},{"name":"Badge","sourcePath":"components/data/Badge.jsx"},{"name":"BalanceCard","sourcePath":"components/data/BalanceCard.jsx"},{"name":"RequestRow","sourcePath":"components/data/RequestRow.jsx"},{"name":"Skeleton","sourcePath":"components/data/Skeleton.jsx"},{"name":"StatusPill","sourcePath":"components/data/StatusPill.jsx"},{"name":"TeamCalendar","sourcePath":"components/data/TeamCalendar.jsx"},{"name":"EmptyState","sourcePath":"components/feedback/EmptyState.jsx"},{"name":"Modal","sourcePath":"components/feedback/Modal.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Button","sourcePath":"components/forms/Button.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"DatePicker","sourcePath":"components/forms/DatePicker.jsx"},{"name":"FileUpload","sourcePath":"components/forms/FileUpload.jsx"},{"name":"FilterChip","sourcePath":"components/forms/FilterChip.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"SearchBar","sourcePath":"components/forms/SearchBar.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Toggle","sourcePath":"components/forms/Toggle.jsx"},{"name":"Icon","sourcePath":"components/icon/Icon.jsx"},{"name":"BottomNav","sourcePath":"components/navigation/BottomNav.jsx"}],"sourceHashes":{"components/data/ApprovalQueueRow.jsx":"aa3312cd0ddb","components/data/Avatar.jsx":"b455aa1e6756","components/data/Badge.jsx":"fd6e91c50c94","components/data/BalanceCard.jsx":"226a11ce37f5","components/data/RequestRow.jsx":"a6dc815ba6bb","components/data/Skeleton.jsx":"38eda59f9079","components/data/StatusPill.jsx":"d61754c39603","components/data/TeamCalendar.jsx":"61c47826e28a","components/feedback/EmptyState.jsx":"8515a23f42d5","components/feedback/Modal.jsx":"e1f7584f716d","components/feedback/Toast.jsx":"0e27daed1b54","components/forms/Button.jsx":"89edd5da1247","components/forms/Checkbox.jsx":"5566b417718f","components/forms/DatePicker.jsx":"1452f968c8bd","components/forms/FileUpload.jsx":"e0f53bf64164","components/forms/FilterChip.jsx":"074e17c7b5b7","components/forms/Input.jsx":"cf59a3e092fa","components/forms/Radio.jsx":"668caa6cde4d","components/forms/SearchBar.jsx":"2f666289b8f0","components/forms/Select.jsx":"cd29679d9fdc","components/forms/Toggle.jsx":"bf45f854186d","components/icon/Icon.jsx":"fa647ffd6a91","components/navigation/BottomNav.jsx":"37f8ce60912c","ui_kits/leave/AdminSetup.jsx":"7f6e2e5b3468","ui_kits/leave/AppShell.jsx":"4b5583bcd2d0","ui_kits/leave/ApprovalQueue.jsx":"35db14bccd3c","ui_kits/leave/EmployeeDashboard.jsx":"8bfbf8ee0f19","ui_kits/leave/MobileEmployee.jsx":"fe7c1b7641b7","ui_kits/leave/SignIn.jsx":"0875a87c1b7f","ui_kits/leave/TeamCalendarScreen.jsx":"f3653cd35819","ui_kits/leave/data.js":"ec7fed21546b"},"inlinedExternals":[],"unexposedExports":[{"name":"iconPaths","sourcePath":"components/icon/Icon.jsx"},{"name":"monthName","sourcePath":"components/data/TeamCalendar.jsx"}]} */

(() => {

const __ds_ns = (window.FiftyFiveLeaveDesignSystem_3d4947 = window.FiftyFiveLeaveDesignSystem_3d4947 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/data/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SIZES = {
  xs: 20,
  sm: 26,
  md: 36,
  lg: 48
};
function Avatar({
  name = '',
  src,
  size = 'md',
  color,
  style,
  ...rest
}) {
  const px = SIZES[size] || SIZES.md;
  const initials = name.split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  return /*#__PURE__*/React.createElement("span", _extends({
    title: name,
    style: {
      width: px,
      height: px,
      flex: 'none',
      borderRadius: 'var(--radius-full)',
      background: color || 'var(--surface-card)',
      color: 'var(--text-strong)',
      display: 'grid',
      placeItems: 'center',
      overflow: 'hidden',
      fontSize: Math.round(px * 0.36) + 'px',
      fontWeight: 'var(--weight-semibold)',
      letterSpacing: '0.2px',
      border: '1px solid var(--hairline-soft)',
      ...style
    }
  }, rest), src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: name,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }) : initials);
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/data/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Badge({
  children,
  tone = 'neutral',
  style,
  ...rest
}) {
  const tones = {
    neutral: {
      bg: 'var(--surface-card)',
      fg: 'var(--text-body)'
    },
    info: {
      bg: 'var(--status-info-bg)',
      fg: 'var(--status-info-fg)'
    },
    primary: {
      bg: 'var(--action-primary)',
      fg: 'var(--text-on-primary)'
    },
    count: {
      bg: 'var(--action-primary)',
      fg: 'var(--text-on-primary)'
    }
  };
  const t = tones[tone] || tones.neutral;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      minWidth: '22px',
      height: '22px',
      padding: '0 var(--space-2)',
      borderRadius: 'var(--radius-full)',
      background: t.bg,
      color: t.fg,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-caption-size)',
      fontWeight: 'var(--weight-bold)',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Badge.jsx", error: String((e && e.message) || e) }); }

// components/data/BalanceCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function BalanceCard({
  label = 'Annual leave',
  remaining = 0,
  unit = 'days left',
  entitled,
  used,
  pending,
  size = 'lg',
  tone = 'card',
  loading = false,
  footnote,
  style,
  ...rest
}) {
  const big = size === 'lg';
  if (loading) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        borderRadius: big ? 'var(--radius-lg)' : 'var(--radius-md)',
        background: 'var(--surface-card)',
        padding: big ? 'var(--space-6)' : 'var(--space-5)',
        display: 'grid',
        gap: 'var(--space-3)',
        ...style
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: '40%',
        height: '14px',
        borderRadius: 'var(--radius-full)',
        background: 'var(--skeleton-base)'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        width: '55%',
        height: big ? '44px' : '30px',
        borderRadius: 'var(--radius-md)',
        background: 'var(--skeleton-base)'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        width: '70%',
        height: '12px',
        borderRadius: 'var(--radius-full)',
        background: 'var(--skeleton-base)'
      }
    }));
  }
  const basis = [];
  if (entitled != null) basis.push(entitled + ' entitled');
  if (used != null) basis.push(used + ' used');
  if (pending != null) basis.push(pending + ' pending');
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      borderRadius: big ? 'var(--radius-lg)' : 'var(--radius-md)',
      background: tone === 'card' ? 'var(--surface-card)' : 'transparent',
      border: tone === 'plain' ? '1px solid var(--hairline)' : 'none',
      padding: big ? 'var(--space-6)' : 'var(--space-5)',
      display: 'grid',
      gap: big ? 'var(--space-3)' : 'var(--space-2)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-label-size)',
      fontWeight: 'var(--text-label-weight)',
      letterSpacing: 'var(--text-label-tracking)',
      textTransform: 'uppercase',
      color: 'var(--text-mute)'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 'var(--space-2)',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: big ? 'var(--text-display-size)' : 'var(--text-heading-xl-size)',
      fontWeight: 'var(--weight-bold)',
      letterSpacing: 'var(--text-display-tracking)',
      lineHeight: 'var(--text-display-leading)',
      color: 'var(--text-strong)'
    }
  }, remaining), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: big ? 'var(--text-heading-md-size)' : 'var(--text-body-size)',
      fontWeight: 'var(--weight-semibold)',
      color: 'var(--text-body)'
    }
  }, unit)), basis.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-small-size)',
      color: 'var(--text-mute)'
    }
  }, basis.join(' · ')), footnote && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-caption-size)',
      color: 'var(--text-faint)'
    }
  }, footnote));
}
Object.assign(__ds_scope, { BalanceCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/BalanceCard.jsx", error: String((e && e.message) || e) }); }

// components/data/Skeleton.jsx
try { (() => {
function Skeleton({
  variant = 'text',
  width,
  height,
  lines = 3,
  style
}) {
  const base = {
    background: 'var(--skeleton-base)',
    borderRadius: 'var(--radius-full)'
  };
  if (variant === 'balance') {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        borderRadius: 'var(--radius-lg)',
        background: 'var(--surface-card)',
        padding: 'var(--space-6)',
        display: 'grid',
        gap: 'var(--space-3)',
        ...style
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        ...base,
        width: '35%',
        height: '12px'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        ...base,
        width: '55%',
        height: '44px',
        borderRadius: 'var(--radius-md)'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        ...base,
        width: '70%',
        height: '12px'
      }
    }));
  }
  if (variant === 'row') {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gap: 'var(--space-2)',
        ...style
      }
    }, Array.from({
      length: lines
    }).map((_, i) => /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-4)',
        padding: 'var(--space-4) 0',
        borderBottom: '1px solid var(--hairline)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gap: '8px',
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        ...base,
        width: '42%',
        height: '14px'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        ...base,
        width: '28%',
        height: '11px'
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        ...base,
        width: '76px',
        height: '24px'
      }
    }))));
  }
  if (variant === 'circle') {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        ...base,
        width: width || '36px',
        height: height || '36px',
        ...style
      }
    });
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--space-2)',
      ...style
    }
  }, Array.from({
    length: lines
  }).map((_, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      ...base,
      width: i === lines - 1 ? '60%' : width || '100%',
      height: height || '12px'
    }
  })));
}
Object.assign(__ds_scope, { Skeleton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/Skeleton.jsx", error: String((e && e.message) || e) }); }

// components/data/StatusPill.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const MAP = {
  pending: {
    bg: 'var(--status-pending-bg)',
    fg: 'var(--status-pending-fg)',
    label: 'Pending'
  },
  approved: {
    bg: 'var(--status-approved-bg)',
    fg: 'var(--status-approved-fg)',
    label: 'Approved'
  },
  declined: {
    bg: 'var(--status-declined-bg)',
    fg: 'var(--status-declined-fg)',
    label: 'Declined'
  },
  cancelled: {
    bg: 'var(--surface-card)',
    fg: 'var(--text-mute)',
    label: 'Cancelled'
  }
};
function StatusPill({
  status = 'pending',
  label,
  size = 'md',
  style,
  ...rest
}) {
  const t = MAP[status] || MAP.pending;
  const sm = size === 'sm';
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      height: sm ? '24px' : '28px',
      padding: sm ? '0 var(--space-3)' : '0 var(--space-4)',
      borderRadius: 'var(--radius-full)',
      background: t.bg,
      color: t.fg,
      fontFamily: 'var(--font-sans)',
      fontSize: sm ? 'var(--text-caption-size)' : 'var(--text-small-size)',
      fontWeight: 'var(--weight-bold)',
      letterSpacing: '0.1px',
      whiteSpace: 'nowrap',
      ...style
    }
  }, rest), label || t.label);
}
Object.assign(__ds_scope, { StatusPill });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/StatusPill.jsx", error: String((e && e.message) || e) }); }

// components/data/TeamCalendar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function TeamCalendar({
  year = 2026,
  month = 7,
  entries = [],
  onDayClick,
  style,
  ...rest
}) {
  const firstDay = new Date(year, month, 1);
  const lead = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const weeks = [];
  let day = 1 - lead;
  while (day <= daysInMonth) {
    const week = [];
    for (let i = 0; i < 7; i++) {
      week.push(day >= 1 && day <= daysInMonth ? day : null);
      day++;
    }
    weeks.push(week);
  }
  const today = 12;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(7,1fr)',
      borderBottom: '1px solid var(--hairline)'
    }
  }, DAY_LABELS.map((d, i) => /*#__PURE__*/React.createElement("div", {
    key: d,
    style: {
      padding: 'var(--space-2) var(--space-3)',
      fontSize: 'var(--text-label-size)',
      fontWeight: 'var(--text-label-weight)',
      letterSpacing: 'var(--text-label-tracking)',
      textTransform: 'uppercase',
      color: i > 4 ? 'var(--text-faint)' : 'var(--text-mute)'
    }
  }, d))), weeks.map((week, wi) => {
    const bars = [];
    entries.forEach((e, ei) => {
      const wStart = week.find(d => d != null);
      const wEnd = [...week].reverse().find(d => d != null);
      if (wStart == null) return;
      const s = Math.max(e.start, wStart);
      const en = Math.min(e.end, wEnd);
      if (s > en) return;
      const col = week.indexOf(s);
      const span = en - s + 1;
      bars.push({
        ...e,
        col,
        span,
        key: ei + '-' + wi,
        startsHere: e.start === s,
        half: e.half && e.start === e.end
      });
    });
    const lanes = [];
    bars.forEach(b => {
      let lane = 0;
      while (lanes[lane] && lanes[lane].some(o => !(b.col + b.span <= o.col || o.col + o.span <= b.col))) lane++;
      lanes[lane] = lanes[lane] || [];
      lanes[lane].push(b);
      b.lane = lane;
    });
    const laneCount = Math.max(lanes.length, 1);
    return /*#__PURE__*/React.createElement("div", {
      key: wi,
      style: {
        position: 'relative',
        borderBottom: '1px solid var(--hairline)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(7,1fr)'
      }
    }, week.map((d, di) => /*#__PURE__*/React.createElement("div", {
      key: di,
      onClick: () => d && onDayClick && onDayClick(d),
      style: {
        minHeight: 34 + laneCount * 30 + 'px',
        borderLeft: di === 0 ? 'none' : '1px solid var(--hairline-soft)',
        background: di > 4 ? 'var(--surface-soft)' : 'transparent',
        padding: 'var(--space-2)',
        cursor: d && onDayClick ? 'pointer' : 'default'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'inline-grid',
        placeItems: 'center',
        minWidth: '24px',
        height: '24px',
        borderRadius: 'var(--radius-full)',
        background: d === today ? 'var(--action-primary)' : 'transparent',
        color: d === today ? 'var(--text-on-primary)' : d ? 'var(--text-body)' : 'transparent',
        fontSize: 'var(--text-small-size)',
        fontWeight: d === today ? 'var(--weight-bold)' : 'var(--weight-medium)'
      }
    }, d || '')))), bars.map(b => /*#__PURE__*/React.createElement("div", {
      key: b.key,
      title: b.name + ' — ' + b.type,
      style: {
        position: 'absolute',
        top: 34 + b.lane * 30 + 'px',
        left: 'calc(' + b.col / 7 * 100 + '% + 6px)',
        width: 'calc(' + (b.half ? b.span / 2 : b.span) / 7 * 100 + '% - 12px)',
        height: '26px',
        borderRadius: 'var(--radius-full)',
        background: b.color,
        color: '#ffffff',
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-2)',
        padding: '0 var(--space-2)',
        overflow: 'hidden',
        whiteSpace: 'nowrap'
      }
    }, b.startsHere && /*#__PURE__*/React.createElement(__ds_scope.Avatar, {
      name: b.name,
      src: b.photo,
      size: "xs",
      style: {
        border: 'none',
        background: 'rgba(255,255,255,0.28)',
        color: '#ffffff'
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 'var(--text-caption-size)',
        fontWeight: 'var(--weight-semibold)',
        overflow: 'hidden',
        textOverflow: 'ellipsis'
      }
    }, b.name, b.half ? ' · half day' : ''))));
  }));
}
const monthName = m => MONTHS[m];
Object.assign(__ds_scope, { TeamCalendar, monthName });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/TeamCalendar.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function Radio({
  name,
  value,
  checked = false,
  onChange,
  label,
  description,
  disabled = false,
  id,
  style
}) {
  const uid = React.useId();
  const rid = id || uid;
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: rid,
    style: {
      display: 'flex',
      gap: 'var(--space-3)',
      alignItems: 'flex-start',
      minHeight: 'var(--tap-min)',
      padding: 'var(--space-2) 0',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.6 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", {
    id: rid,
    type: "radio",
    name: name,
    value: value,
    checked: checked,
    disabled: disabled,
    onChange: () => onChange && onChange(value),
    style: {
      position: 'absolute',
      opacity: 0,
      width: 1,
      height: 1
    }
  }), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      width: '22px',
      height: '22px',
      flex: 'none',
      marginTop: '1px',
      borderRadius: 'var(--radius-full)',
      border: '1px solid ' + (checked ? 'var(--action-primary)' : 'var(--border-input)'),
      background: 'var(--canvas)',
      display: 'grid',
      placeItems: 'center'
    }
  }, checked && /*#__PURE__*/React.createElement("span", {
    style: {
      width: '11px',
      height: '11px',
      borderRadius: 'var(--radius-full)',
      background: 'var(--action-primary)'
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'grid',
      gap: '2px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-body-size)',
      color: 'var(--text-strong)'
    }
  }, label), description && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-small-size)',
      color: 'var(--text-mute)'
    }
  }, description)));
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Toggle.jsx
try { (() => {
function Toggle({
  checked = false,
  onChange,
  label,
  description,
  disabled = false,
  id,
  style
}) {
  const uid = React.useId();
  const tid = id || uid;
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: tid,
    style: {
      display: 'flex',
      gap: 'var(--space-4)',
      alignItems: 'center',
      justifyContent: 'space-between',
      minHeight: 'var(--tap-min)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.6 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'grid',
      gap: '2px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-body-size)',
      fontWeight: 'var(--weight-semibold)',
      color: 'var(--text-strong)'
    }
  }, label), description && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-small-size)',
      color: 'var(--text-mute)'
    }
  }, description)), /*#__PURE__*/React.createElement("input", {
    id: tid,
    type: "checkbox",
    role: "switch",
    checked: checked,
    disabled: disabled,
    onChange: e => onChange && onChange(e.target.checked),
    style: {
      position: 'absolute',
      opacity: 0,
      width: 1,
      height: 1
    }
  }), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      width: '48px',
      height: '28px',
      flex: 'none',
      borderRadius: 'var(--radius-full)',
      background: checked ? 'var(--action-primary)' : 'var(--c-stone)',
      display: 'flex',
      alignItems: 'center',
      padding: '3px',
      justifyContent: checked ? 'flex-end' : 'flex-start',
      transition: 'background var(--motion-press) var(--motion-ease)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: '22px',
      height: '22px',
      borderRadius: 'var(--radius-full)',
      background: 'var(--canvas)'
    }
  })));
}
Object.assign(__ds_scope, { Toggle });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Toggle.jsx", error: String((e && e.message) || e) }); }

// components/icon/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Line icon set: 24x24, 2px stroke, round caps/joins, nothing filled.
// Path data copied from Lucide (ISC licence) so the product ships one
// consistent stroke family without hand-drawn one-offs.
const iconPaths = {
  calendar: ['M8 2v4', 'M16 2v4', 'M3 10h18', 'M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z'],
  check: ['M20 6 9 17l-5-5'],
  x: ['M18 6 6 18', 'M6 6l12 12'],
  chevronDown: ['m6 9 6 6 6-6'],
  chevronUp: ['m18 15-6-6-6 6'],
  chevronLeft: ['m15 18-6-6 6-6'],
  chevronRight: ['m9 18 6-6-6-6'],
  search: ['M11 3a8 8 0 1 0 0 16 8 8 0 0 0 0-16z', 'm21 21-4.3-4.3'],
  filter: ['M22 3H2l8 9.46V19l4 2v-8.54L22 3z'],
  upload: ['M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'M17 8l-5-5-5 5', 'M12 3v12'],
  home: ['M3 9.5 12 2l9 7.5V20a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z'],
  file: ['M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z', 'M14 2v5h5', 'M8 13h8', 'M8 17h5'],
  users: ['M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2', 'M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', 'M22 21v-2a4 4 0 0 0-3-3.87', 'M16 3.13a4 4 0 0 1 0 7.75'],
  inbox: ['M22 12h-6l-2 3h-4l-2-3H2', 'M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z'],
  plus: ['M5 12h14', 'M12 5v14'],
  alert: ['M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z', 'M12 8v4', 'M12 16h.01'],
  info: ['M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z', 'M12 16v-4', 'M12 8h.01'],
  clock: ['M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z', 'M12 6v6l4 2'],
  checkCircle: ['M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z', 'm9 12 2 2 4-4'],
  logOut: ['M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4', 'M16 17l5-5-5-5', 'M21 12H9'],
  sun: ['M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', 'M12 2v2', 'M12 20v2', 'M4.93 4.93l1.41 1.41', 'M17.66 17.66l1.41 1.41', 'M2 12h2', 'M20 12h2', 'M6.34 17.66l-1.41 1.41', 'M19.07 4.93l-1.41 1.41'],
  moon: ['M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z'],
  trash: ['M3 6h18', 'M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6', 'M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2'],
  sliders: ['M4 21v-7', 'M4 10V3', 'M12 21v-9', 'M12 8V3', 'M20 21v-5', 'M20 12V3', 'M1 14h6', 'M9 8h6', 'M17 16h6'],
  arrowRight: ['M5 12h14', 'm12 5 7 7-7 7'],
  download: ['M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'M7 10l5 5 5-5', 'M12 15V3'],
  bell: ['M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9', 'M13.73 21a2 2 0 0 1-3.46 0']
};
function Icon({
  name = 'check',
  size = 20,
  strokeWidth = 2,
  color = 'currentColor',
  style,
  ...rest
}) {
  const paths = iconPaths[name] || [];
  return /*#__PURE__*/React.createElement("svg", _extends({
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: strokeWidth,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    focusable: "false",
    style: {
      display: 'block',
      flex: 'none',
      ...style
    }
  }, rest), paths.map((d, i) => /*#__PURE__*/React.createElement("path", {
    key: i,
    d: d
  })));
}
Object.assign(__ds_scope, { iconPaths, Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/icon/Icon.jsx", error: String((e && e.message) || e) }); }

// components/data/RequestRow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function RequestRow({
  type = 'Annual leave',
  dates,
  days,
  status = 'pending',
  note,
  onClick,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    role: onClick ? 'button' : undefined,
    tabIndex: onClick ? 0 : undefined,
    onClick: onClick,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-4)',
      padding: 'var(--space-4) 0',
      borderBottom: '1px solid var(--hairline)',
      cursor: onClick ? 'pointer' : 'default',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: '2px',
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-body-size)',
      fontWeight: 'var(--weight-semibold)',
      color: 'var(--text-strong)'
    }
  }, dates), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-small-size)',
      color: 'var(--text-mute)',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, type, days != null ? ' · ' + days + (days === 1 ? ' day' : ' days') : '', note ? ' · ' + note : '')), /*#__PURE__*/React.createElement(__ds_scope.StatusPill, {
    status: status,
    size: "sm"
  }), onClick && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevronRight",
    size: 18,
    color: "var(--text-faint)"
  }));
}
Object.assign(__ds_scope, { RequestRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/RequestRow.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TONES = {
  success: {
    icon: 'checkCircle',
    fg: 'var(--status-approved-fg)',
    bg: 'var(--status-approved-bg)'
  },
  error: {
    icon: 'alert',
    fg: 'var(--status-declined-fg)',
    bg: 'var(--status-declined-bg)'
  },
  info: {
    icon: 'info',
    fg: 'var(--status-info-fg)',
    bg: 'var(--status-info-bg)'
  }
};
function Toast({
  tone = 'success',
  title,
  body,
  actionLabel,
  onAction,
  onDismiss,
  style,
  ...rest
}) {
  const t = TONES[tone] || TONES.success;
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "status",
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 'var(--space-3)',
      maxWidth: '440px',
      padding: 'var(--space-4)',
      borderRadius: 'var(--radius-md)',
      background: 'var(--canvas)',
      border: '1px solid var(--hairline)',
      boxShadow: 'var(--elevation-toast)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      width: '28px',
      height: '28px',
      flex: 'none',
      borderRadius: 'var(--radius-full)',
      background: t.bg,
      display: 'grid',
      placeItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: t.icon,
    size: 16,
    color: t.fg
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: '2px',
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-body-size)',
      fontWeight: 'var(--weight-semibold)',
      color: 'var(--text-strong)'
    }
  }, title), body && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-small-size)',
      color: 'var(--text-mute)'
    }
  }, body), actionLabel && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onAction,
    style: {
      justifySelf: 'start',
      marginTop: 'var(--space-2)',
      border: 'none',
      background: 'transparent',
      padding: 0,
      cursor: 'pointer',
      font: 'inherit',
      fontSize: 'var(--text-small-size)',
      fontWeight: 'var(--weight-semibold)',
      color: 'var(--action-primary)',
      textDecoration: 'underline',
      textUnderlineOffset: '2px'
    }
  }, actionLabel)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onDismiss,
    "aria-label": "Dismiss",
    style: {
      border: 'none',
      background: 'transparent',
      cursor: 'pointer',
      color: 'var(--text-faint)',
      padding: 0
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 16
  })));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/forms/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const heights = {
  sm: 'var(--control-height-sm)',
  md: 'var(--control-height-md)',
  lg: 'var(--control-height-lg)'
};
function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  fullWidth = false,
  icon,
  iconAfter,
  type = 'button',
  children,
  onClick,
  style,
  ...rest
}) {
  const [pressed, setPressed] = React.useState(false);
  const tones = {
    primary: {
      bg: pressed ? 'var(--action-primary-pressed)' : 'var(--action-primary)',
      fg: 'var(--text-on-primary)',
      bd: 'transparent'
    },
    secondary: {
      bg: pressed ? 'var(--action-secondary-pressed)' : 'var(--action-secondary)',
      fg: 'var(--text-strong)',
      bd: 'transparent'
    },
    outline: {
      bg: pressed ? 'var(--surface-card)' : 'transparent',
      fg: 'var(--text-strong)',
      bd: 'var(--border-input)'
    },
    ghost: {
      bg: pressed ? 'var(--surface-card)' : 'transparent',
      fg: 'var(--text-body)',
      bd: 'transparent'
    },
    danger: {
      bg: 'transparent',
      fg: 'var(--status-declined-fg)',
      bd: 'var(--status-declined-fg)'
    }
  };
  const t = tones[variant] || tones.primary;
  const isOff = disabled || loading;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: isOff,
    onClick: onClick,
    onPointerDown: () => setPressed(true),
    onPointerUp: () => setPressed(false),
    onPointerLeave: () => setPressed(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 'var(--space-2)',
      height: heights[size],
      minHeight: size === 'sm' ? undefined : 'var(--tap-min)',
      padding: size === 'sm' ? '0 var(--space-3)' : '0 var(--space-5)',
      width: fullWidth ? '100%' : undefined,
      borderRadius: 'var(--radius-md)',
      border: '1px solid ' + (isOff ? 'transparent' : t.bd),
      background: isOff ? 'var(--action-disabled-bg)' : t.bg,
      color: isOff ? 'var(--action-disabled-fg)' : t.fg,
      fontFamily: 'var(--font-sans)',
      fontSize: size === 'sm' ? 'var(--text-small-size)' : 'var(--text-body-size)',
      fontWeight: 'var(--weight-semibold)',
      letterSpacing: '-0.1px',
      cursor: isOff ? 'not-allowed' : 'pointer',
      transition: 'background var(--motion-press) var(--motion-ease), color var(--motion-press) var(--motion-ease)',
      ...style
    }
  }, rest), loading ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "clock",
    size: 18
  }) : icon ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 18
  }) : null, /*#__PURE__*/React.createElement("span", null, loading ? 'Working…' : children), iconAfter && !loading ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: iconAfter,
    size: 18
  }) : null);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Button.jsx", error: String((e && e.message) || e) }); }

// components/data/ApprovalQueueRow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function ApprovalQueueRow({
  name,
  role,
  photo,
  type = 'Annual leave',
  dates,
  days,
  coverage,
  note,
  status,
  onApprove,
  onDecline,
  onClick,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-4)',
      padding: 'var(--space-4)',
      borderRadius: 'var(--radius-md)',
      background: 'var(--surface-card)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Avatar, {
    name: name,
    src: photo,
    size: "lg"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: '3px',
      flex: 1,
      minWidth: 0
    },
    onClick: onClick
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 'var(--space-2)',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-heading-md-size)',
      fontWeight: 'var(--weight-semibold)',
      color: 'var(--text-strong)',
      letterSpacing: '-0.2px'
    }
  }, name), role && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-small-size)',
      color: 'var(--text-faint)'
    }
  }, role)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-body-size)',
      color: 'var(--text-body)'
    }
  }, /*#__PURE__*/React.createElement("strong", {
    style: {
      fontWeight: 'var(--weight-semibold)'
    }
  }, dates), " \xB7 ", type, days != null ? ' · ' + days + (days === 1 ? ' day' : ' days') : ''), (coverage || note) && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-small-size)',
      color: 'var(--text-mute)'
    }
  }, coverage, coverage && note ? ' — ' : '', note)), status ? /*#__PURE__*/React.createElement(__ds_scope.StatusPill, {
    status: status
  }) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-2)',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "secondary",
    size: "md",
    onClick: onDecline
  }, "Decline"), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "primary",
    size: "md",
    onClick: onApprove
  }, "Approve")));
}
Object.assign(__ds_scope, { ApprovalQueueRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/ApprovalQueueRow.jsx", error: String((e && e.message) || e) }); }

// components/feedback/EmptyState.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function EmptyState({
  icon = 'inbox',
  title = "You're all caught up",
  body,
  actionLabel,
  onAction,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'grid',
      justifyItems: 'center',
      textAlign: 'center',
      gap: 'var(--space-3)',
      padding: 'var(--space-7) var(--space-5)',
      borderRadius: 'var(--radius-lg)',
      background: 'var(--surface-card)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      width: '56px',
      height: '56px',
      borderRadius: 'var(--radius-full)',
      background: 'var(--canvas)',
      display: 'grid',
      placeItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 24,
    color: "var(--text-mute)"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-heading-lg-size)',
      fontWeight: 'var(--weight-semibold)',
      letterSpacing: '-0.4px',
      color: 'var(--text-strong)'
    }
  }, title), body && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-body-size)',
      color: 'var(--text-mute)',
      maxWidth: '42ch'
    }
  }, body), actionLabel && /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "secondary",
    onClick: onAction,
    style: {
      marginTop: 'var(--space-2)'
    }
  }, actionLabel));
}
Object.assign(__ds_scope, { EmptyState });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/EmptyState.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Modal.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Modal({
  open = true,
  title,
  body,
  children,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  onConfirm,
  onCancel,
  tone = 'primary',
  inline = false,
  style,
  ...rest
}) {
  if (!open) return null;
  const panel = /*#__PURE__*/React.createElement("div", _extends({
    role: "dialog",
    "aria-modal": "true",
    "aria-label": title,
    style: {
      width: '100%',
      maxWidth: '480px',
      background: 'var(--canvas)',
      borderRadius: 'var(--radius-lg)',
      padding: 'var(--space-6)',
      boxShadow: 'var(--elevation-modal)',
      display: 'grid',
      gap: 'var(--space-4)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-heading-lg-size)',
      fontWeight: 'var(--weight-semibold)',
      letterSpacing: '-0.4px',
      color: 'var(--text-strong)'
    }
  }, title), body && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-body-size)',
      color: 'var(--text-body)'
    }
  }, body), children, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-2)',
      justifyContent: 'flex-end',
      marginTop: 'var(--space-2)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "secondary",
    onClick: onCancel
  }, cancelLabel), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: tone === 'danger' ? 'danger' : 'primary',
    onClick: onConfirm
  }, confirmLabel)));
  if (inline) return panel;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      inset: 0,
      background: 'var(--surface-scrim)',
      display: 'grid',
      placeItems: 'center',
      padding: 'var(--space-5)',
      zIndex: 50
    },
    onClick: onCancel
  }, /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      width: '100%',
      maxWidth: '480px'
    }
  }, panel));
}
Object.assign(__ds_scope, { Modal });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Modal.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function Checkbox({
  checked = false,
  onChange,
  label,
  description,
  disabled = false,
  id,
  style
}) {
  const uid = React.useId();
  const cid = id || uid;
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: cid,
    style: {
      display: 'flex',
      gap: 'var(--space-3)',
      alignItems: 'flex-start',
      minHeight: 'var(--tap-min)',
      padding: 'var(--space-2) 0',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.6 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", {
    id: cid,
    type: "checkbox",
    checked: checked,
    disabled: disabled,
    onChange: e => onChange && onChange(e.target.checked),
    style: {
      position: 'absolute',
      opacity: 0,
      width: 1,
      height: 1
    }
  }), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      width: '22px',
      height: '22px',
      flex: 'none',
      marginTop: '1px',
      borderRadius: 'var(--radius-sm)',
      border: '1px solid ' + (checked ? 'var(--action-primary)' : 'var(--border-input)'),
      background: checked ? 'var(--action-primary)' : 'var(--canvas)',
      display: 'grid',
      placeItems: 'center',
      transition: 'background var(--motion-press) var(--motion-ease)'
    }
  }, checked && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "check",
    size: 15,
    strokeWidth: 3,
    color: "var(--text-on-primary)"
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'grid',
      gap: '2px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-body-size)',
      color: 'var(--text-strong)'
    }
  }, label), description && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-small-size)',
      color: 'var(--text-mute)'
    }
  }, description)));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/DatePicker.jsx
try { (() => {
const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function gridFor(year, month) {
  const first = new Date(year, month, 1);
  const lead = (first.getDay() + 6) % 7;
  const days = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < lead; i++) cells.push(null);
  for (let d = 1; d <= days; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}
function DatePicker({
  label = 'Dates',
  start,
  end,
  onChange,
  month = 7,
  year = 2026,
  workingDays,
  error,
  hint,
  open: openProp,
  style
}) {
  const [open, setOpen] = React.useState(openProp || false);
  const [view, setView] = React.useState({
    m: month,
    y: year
  });
  const cells = gridFor(view.y, view.m);
  const inRange = d => d && start && end && d >= start && d <= end;
  const isEdge = d => d && (d === start || d === end);
  const pick = d => {
    if (!start || start && end) onChange && onChange({
      start: d,
      end: null
    });else onChange && onChange({
      start: Math.min(start, d),
      end: Math.max(start, d)
    });
  };
  const fmt = d => d ? d + ' ' + MONTHS[view.m].slice(0, 3) : '';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--space-2)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-small-size)',
      fontWeight: 'var(--weight-semibold)',
      color: 'var(--text-strong)'
    }
  }, label), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setOpen(o => !o),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-3)',
      width: '100%',
      height: 'var(--control-height-lg)',
      padding: '0 var(--space-4)',
      borderRadius: 'var(--radius-md)',
      background: 'var(--canvas)',
      border: '1px solid ' + (error ? 'var(--status-declined-fg)' : open ? 'var(--focus-inner)' : 'var(--border-input)'),
      font: 'inherit',
      fontSize: 'var(--text-body-size)',
      color: start ? 'var(--text-strong)' : 'var(--text-faint)',
      cursor: 'pointer',
      textAlign: 'left'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "calendar",
    size: 18,
    color: "var(--text-mute)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, start ? fmt(start) + (end ? ' — ' + fmt(end) : '') : 'Pick your dates'), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: open ? 'chevronUp' : 'chevronDown',
    size: 18,
    color: "var(--text-mute)"
  })), open && /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: 'var(--radius-md)',
      border: '1px solid var(--hairline)',
      background: 'var(--canvas)',
      padding: 'var(--space-4)',
      display: 'grid',
      gap: 'var(--space-3)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": "Previous month",
    onClick: () => setView(v => ({
      m: (v.m + 11) % 12,
      y: v.m === 0 ? v.y - 1 : v.y
    })),
    style: {
      border: 'none',
      background: 'transparent',
      cursor: 'pointer',
      color: 'var(--text-body)',
      padding: 'var(--space-2)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevronLeft",
    size: 18
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-heading-md-size)',
      fontWeight: 'var(--weight-semibold)',
      color: 'var(--text-strong)'
    }
  }, MONTHS[view.m], " ", view.y), /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": "Next month",
    onClick: () => setView(v => ({
      m: (v.m + 1) % 12,
      y: v.m === 11 ? v.y + 1 : v.y
    })),
    style: {
      border: 'none',
      background: 'transparent',
      cursor: 'pointer',
      color: 'var(--text-body)',
      padding: 'var(--space-2)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevronRight",
    size: 18
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(7,1fr)',
      gap: '2px'
    }
  }, DAYS.map((d, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      textAlign: 'center',
      fontSize: 'var(--text-caption-size)',
      fontWeight: 'var(--weight-bold)',
      letterSpacing: 'var(--text-label-tracking)',
      color: 'var(--text-faint)',
      padding: 'var(--space-2) 0'
    }
  }, d)), cells.map((d, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    type: "button",
    disabled: !d,
    onClick: () => pick(d),
    style: {
      height: '38px',
      border: 'none',
      cursor: d ? 'pointer' : 'default',
      borderRadius: isEdge(d) ? 'var(--radius-full)' : inRange(d) ? '0' : 'var(--radius-full)',
      background: isEdge(d) ? 'var(--action-primary)' : inRange(d) ? 'var(--action-primary-soft)' : 'transparent',
      color: isEdge(d) ? 'var(--text-on-primary)' : d ? 'var(--text-body)' : 'transparent',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-small-size)',
      fontWeight: isEdge(d) ? 'var(--weight-bold)' : 'var(--weight-regular)'
    }
  }, d || '')))), error ? /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--status-declined-fg)',
      fontSize: 'var(--text-small-size)'
    }
  }, error) : workingDays != null ? /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--text-mute)',
      fontSize: 'var(--text-small-size)'
    }
  }, workingDays, " working days \u2014 weekends and company holidays are already excluded.") : hint ? /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--text-mute)',
      fontSize: 'var(--text-small-size)'
    }
  }, hint) : null);
}
Object.assign(__ds_scope, { DatePicker });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/DatePicker.jsx", error: String((e && e.message) || e) }); }

// components/forms/FileUpload.jsx
try { (() => {
function FileUpload({
  label = 'Employee roster',
  hint = 'CSV up to 5 MB. Columns: name, email, manager, start date.',
  state = 'idle',
  fileName,
  progress = 0,
  error,
  rowCount,
  onSelect,
  style
}) {
  const [dragging, setDragging] = React.useState(false);
  const active = dragging || state === 'dragging';
  const border = error || state === 'error' ? 'var(--status-declined-fg)' : active ? 'var(--action-primary)' : 'var(--hairline)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--space-2)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-small-size)',
      fontWeight: 'var(--weight-semibold)',
      color: 'var(--text-strong)'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    onDragOver: e => {
      e.preventDefault();
      setDragging(true);
    },
    onDragLeave: () => setDragging(false),
    onDrop: e => {
      e.preventDefault();
      setDragging(false);
      onSelect && onSelect(e);
    },
    style: {
      borderRadius: 'var(--radius-md)',
      border: '1px dashed ' + border,
      background: active ? 'var(--action-primary-soft)' : 'var(--surface-card)',
      padding: 'var(--space-5)',
      display: 'grid',
      gap: 'var(--space-3)',
      justifyItems: 'center',
      textAlign: 'center',
      transition: 'background var(--motion-press) var(--motion-ease)'
    }
  }, state === 'success' ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "checkCircle",
    size: 26,
    color: "var(--status-approved-fg)"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 'var(--weight-semibold)',
      color: 'var(--text-strong)'
    }
  }, fileName || 'roster.csv', " uploaded"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-small-size)',
      color: 'var(--text-mute)'
    }
  }, rowCount != null ? rowCount + ' employees ready to import' : 'Ready to import')) : state === 'uploading' ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 'var(--weight-semibold)',
      color: 'var(--text-strong)'
    }
  }, fileName || 'roster.csv'), /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      maxWidth: '320px',
      height: '6px',
      borderRadius: 'var(--radius-full)',
      background: 'var(--hairline-soft)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: progress + '%',
      height: '100%',
      background: 'var(--action-primary)',
      transition: 'width var(--motion-sheet) var(--motion-ease)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-small-size)',
      color: 'var(--text-mute)'
    }
  }, "Checking rows\u2026 ", progress, "%")) : state === 'error' ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "alert",
    size: 26,
    color: "var(--status-declined-fg)"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 'var(--weight-semibold)',
      color: 'var(--text-strong)'
    }
  }, fileName || 'roster.csv', " could not be read"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-small-size)',
      color: 'var(--status-declined-fg)',
      maxWidth: '380px'
    }
  }, error || 'Row 14 has no email address. Add it and upload the file again.'), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "secondary",
    size: "sm",
    onClick: onSelect
  }, "Choose another file")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "upload",
    size: 26,
    color: "var(--text-mute)"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 'var(--weight-semibold)',
      color: 'var(--text-strong)'
    }
  }, "Drop the roster here"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-small-size)',
      color: 'var(--text-mute)',
      maxWidth: '380px'
    }
  }, hint), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "secondary",
    size: "sm",
    onClick: onSelect
  }, "Choose a file"))));
}
Object.assign(__ds_scope, { FileUpload });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/FileUpload.jsx", error: String((e && e.message) || e) }); }

// components/forms/FilterChip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function FilterChip({
  label,
  active = false,
  count,
  onClick,
  icon,
  disabled = false,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    onClick: onClick,
    disabled: disabled,
    "aria-pressed": active,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 'var(--space-2)',
      height: '36px',
      padding: '0 var(--space-4)',
      borderRadius: 'var(--radius-full)',
      border: '1px solid ' + (active ? 'var(--text-strong)' : 'transparent'),
      background: active ? 'var(--text-strong)' : 'var(--surface-card)',
      color: active ? 'var(--canvas)' : 'var(--text-body)',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-small-size)',
      fontWeight: 'var(--weight-semibold)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      transition: 'background var(--motion-press) var(--motion-ease), color var(--motion-press) var(--motion-ease)',
      ...style
    }
  }, rest), icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 15
  }), /*#__PURE__*/React.createElement("span", null, label), count != null && /*#__PURE__*/React.createElement("span", {
    style: {
      opacity: 0.7,
      fontWeight: 'var(--weight-regular)'
    }
  }, count));
}
Object.assign(__ds_scope, { FilterChip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/FilterChip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Input({
  label,
  hint,
  error,
  value,
  onChange,
  placeholder,
  type = 'text',
  disabled = false,
  required = false,
  leadingIcon,
  trailing,
  id,
  style,
  ...rest
}) {
  const [focused, setFocused] = React.useState(false);
  const uid = React.useId();
  const inputId = id || uid;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--space-2)',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      fontSize: 'var(--text-small-size)',
      fontWeight: 'var(--weight-semibold)',
      color: 'var(--text-strong)'
    }
  }, label, required ? /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-faint)',
      fontWeight: 'var(--weight-regular)'
    }
  }, " (required)") : null), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-2)',
      height: 'var(--control-height-lg)',
      padding: '0 var(--space-4)',
      borderRadius: 'var(--radius-md)',
      background: disabled ? 'var(--surface-card)' : 'var(--canvas)',
      border: '1px solid ' + (error ? 'var(--status-declined-fg)' : focused ? 'var(--focus-inner)' : 'var(--border-input)'),
      boxShadow: focused && !error ? '0 0 0 1px var(--focus-inner), 0 0 0 5px color-mix(in srgb, var(--focus-outer) 40%, transparent)' : 'none',
      transition: 'box-shadow var(--motion-press) var(--motion-ease), border-color var(--motion-press) var(--motion-ease)'
    }
  }, leadingIcon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: leadingIcon,
    size: 18,
    color: "var(--text-faint)"
  }), /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    type: type,
    value: value,
    onChange: onChange,
    placeholder: placeholder,
    disabled: disabled,
    "aria-invalid": !!error,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: {
      flex: 1,
      minWidth: 0,
      border: 'none',
      outline: 'none',
      background: 'transparent',
      font: 'inherit',
      fontSize: 'var(--text-body-size)',
      color: disabled ? 'var(--text-faint)' : 'var(--text-strong)'
    }
  }, rest)), trailing), error ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-2)',
      alignItems: 'flex-start',
      color: 'var(--status-declined-fg)',
      fontSize: 'var(--text-small-size)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "alert",
    size: 16,
    style: {
      marginTop: '2px'
    }
  }), /*#__PURE__*/React.createElement("span", null, error)) : hint ? /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--text-mute)',
      fontSize: 'var(--text-small-size)'
    }
  }, hint) : null);
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/SearchBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function SearchBar({
  value,
  onChange,
  placeholder = 'Search',
  icon = 'search',
  onClear,
  style,
  ...rest
}) {
  const [focused, setFocused] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-3)',
      height: 'var(--control-height-md)',
      padding: '0 var(--space-4)',
      borderRadius: 'var(--radius-full)',
      background: focused ? 'var(--canvas)' : 'var(--surface-card)',
      border: '1px solid ' + (focused ? 'var(--border-input)' : 'transparent'),
      transition: 'background var(--motion-press) var(--motion-ease)',
      ...style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 18,
    color: "var(--text-mute)"
  }), /*#__PURE__*/React.createElement("input", _extends({
    value: value,
    onChange: onChange,
    placeholder: placeholder,
    type: "search",
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: {
      flex: 1,
      minWidth: 0,
      border: 'none',
      outline: 'none',
      background: 'transparent',
      font: 'inherit',
      fontSize: 'var(--text-small-size)',
      color: 'var(--text-strong)'
    }
  }, rest)), value ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClear,
    "aria-label": "Clear search",
    style: {
      border: 'none',
      background: 'transparent',
      padding: 0,
      cursor: 'pointer',
      color: 'var(--text-mute)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 16
  })) : null);
}
Object.assign(__ds_scope, { SearchBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/SearchBar.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Select({
  label,
  hint,
  error,
  value,
  onChange,
  options = [],
  placeholder = 'Choose…',
  disabled = false,
  id,
  style,
  ...rest
}) {
  const [focused, setFocused] = React.useState(false);
  const uid = React.useId();
  const selectId = id || uid;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--space-2)',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: selectId,
    style: {
      fontSize: 'var(--text-small-size)',
      fontWeight: 'var(--weight-semibold)',
      color: 'var(--text-strong)'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      height: 'var(--control-height-lg)',
      padding: '0 var(--space-4)',
      borderRadius: 'var(--radius-md)',
      background: disabled ? 'var(--surface-card)' : 'var(--canvas)',
      border: '1px solid ' + (error ? 'var(--status-declined-fg)' : focused ? 'var(--focus-inner)' : 'var(--border-input)'),
      boxShadow: focused && !error ? '0 0 0 1px var(--focus-inner), 0 0 0 5px color-mix(in srgb, var(--focus-outer) 40%, transparent)' : 'none'
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    id: selectId,
    value: value,
    onChange: onChange,
    disabled: disabled,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: {
      flex: 1,
      appearance: 'none',
      border: 'none',
      outline: 'none',
      background: 'transparent',
      font: 'inherit',
      fontSize: 'var(--text-body-size)',
      color: disabled ? 'var(--text-faint)' : 'var(--text-strong)',
      cursor: disabled ? 'not-allowed' : 'pointer'
    }
  }, rest), placeholder && /*#__PURE__*/React.createElement("option", {
    value: ""
  }, placeholder), options.map(o => /*#__PURE__*/React.createElement("option", {
    key: o.value,
    value: o.value
  }, o.label))), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevronDown",
    size: 18,
    color: "var(--text-mute)"
  })), error ? /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--status-declined-fg)',
      fontSize: 'var(--text-small-size)'
    }
  }, error) : hint ? /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--text-mute)',
      fontSize: 'var(--text-small-size)'
    }
  }, hint) : null);
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/navigation/BottomNav.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function BottomNav({
  items = [],
  active,
  onChange,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("nav", _extends({
    style: {
      display: 'flex',
      background: 'var(--canvas)',
      borderTop: '1px solid var(--hairline)',
      padding: 'var(--space-2) var(--space-2) var(--space-3)',
      ...style
    }
  }, rest), items.map(it => {
    const on = it.id === active;
    return /*#__PURE__*/React.createElement("button", {
      key: it.id,
      type: "button",
      onClick: () => onChange && onChange(it.id),
      "aria-current": on ? 'page' : undefined,
      style: {
        flex: 1,
        minHeight: 'var(--tap-min)',
        border: 'none',
        background: 'transparent',
        cursor: 'pointer',
        display: 'grid',
        justifyItems: 'center',
        gap: '4px',
        padding: 'var(--space-2) 0',
        color: on ? 'var(--action-primary)' : 'var(--text-mute)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: it.icon,
      size: 22,
      strokeWidth: on ? 2.4 : 2
    }), it.count ? /*#__PURE__*/React.createElement("span", {
      style: {
        position: 'absolute',
        top: '-8px',
        left: '12px'
      }
    }, /*#__PURE__*/React.createElement(__ds_scope.Badge, {
      tone: "count"
    }, it.count)) : null), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 'var(--text-caption-size)',
        fontWeight: on ? 'var(--weight-bold)' : 'var(--weight-medium)'
      }
    }, it.label));
  }));
}
Object.assign(__ds_scope, { BottomNav });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/BottomNav.jsx", error: String((e && e.message) || e) }); }

// ui_kits/leave/AdminSetup.jsx
try { (() => {
const {
  Toggle,
  Button,
  Input,
  FileUpload,
  Badge,
  Icon,
  Modal,
  Toast,
  Select
} = window.FiftyFiveLeaveDesignSystem_3d4947;
function AdminSetup() {
  const D = window.LEAVE_DATA;
  const [types, setTypes] = React.useState(D.leaveTypes);
  const [upload, setUpload] = React.useState('idle');
  const [confirm, setConfirm] = React.useState(false);
  const [toast, setToast] = React.useState(null);
  const flip = i => setTypes(types.map((t, j) => j === i ? {
    ...t,
    active: !t.active
  } : t));
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr 1fr',
      gap: 'var(--space-4)'
    }
  }, [['People on the roster', '214', 'Last import 4 August'], ['Active leave types', String(types.filter(t => t.active).length), 'of ' + types.length + ' configured'], ['Leave year', 'Jan – Dec', 'Balances reset 1 January']].map(([l, v, s]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      background: l.startsWith('People') ? 'var(--surface-card)' : 'transparent',
      border: l.startsWith('People') ? 'none' : '1px solid var(--hairline)',
      borderRadius: 'var(--radius-lg)',
      padding: 'var(--space-6)',
      display: 'grid',
      gap: 'var(--space-2)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-label-size)',
      fontWeight: 'var(--text-label-weight)',
      letterSpacing: 'var(--text-label-tracking)',
      textTransform: 'uppercase',
      color: 'var(--text-mute)'
    }
  }, l), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: l.startsWith('People') ? 'var(--text-display-size)' : 'var(--text-heading-xl-size)',
      fontWeight: 'var(--weight-bold)',
      letterSpacing: 'var(--text-display-tracking)',
      lineHeight: 1.05,
      color: 'var(--text-strong)'
    }
  }, v), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-small-size)',
      color: 'var(--text-mute)'
    }
  }, s)))), /*#__PURE__*/React.createElement(Section, {
    label: "Leave types",
    action: /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      size: "sm",
      icon: "plus"
    }, "Add a type")
  }, /*#__PURE__*/React.createElement("div", null, types.map((t, i) => /*#__PURE__*/React.createElement("div", {
    key: t.name,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-5)',
      padding: 'var(--space-4) 0',
      borderBottom: '1px solid var(--hairline)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-3)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: '10px',
      height: '10px',
      borderRadius: 'var(--radius-full)',
      background: 'var(--c-leave-' + t.name.split(' ')[0].toLowerCase() + ')'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-heading-md-size)',
      fontWeight: 'var(--weight-semibold)',
      color: 'var(--text-strong)'
    }
  }, t.name), t.carry && /*#__PURE__*/React.createElement(Badge, {
    tone: "neutral"
  }, "Carries over")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-small-size)',
      color: 'var(--text-mute)',
      marginTop: '2px'
    }
  }, t.days, " days a year \xB7 ", t.accrual)), /*#__PURE__*/React.createElement(Toggle, {
    checked: t.active,
    onChange: () => flip(i),
    label: t.active ? 'Active' : 'Off',
    style: {
      width: '150px'
    }
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "sm"
  }, "Edit"))))), /*#__PURE__*/React.createElement(Section, {
    label: "Roster and opening balances"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.3fr 1fr',
      gap: 'var(--space-6)',
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement(FileUpload, {
    state: upload,
    fileName: "roster-2026.csv",
    rowCount: 214,
    progress: 62,
    onSelect: () => {
      setUpload('uploading');
      setTimeout(() => setUpload('success'), 900);
    }
  }), upload === 'success' && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 'var(--space-2)'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    onClick: () => setUpload('idle')
  }, "Start over"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    onClick: () => setConfirm(true)
  }, "Import 214 employees"))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-lg)',
      padding: 'var(--space-5)',
      display: 'grid',
      gap: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-heading-md-size)',
      fontWeight: 'var(--weight-semibold)',
      color: 'var(--text-strong)'
    }
  }, "Opening balances"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-small-size)',
      color: 'var(--text-mute)'
    }
  }, "Applied to everyone on import. Individual overrides stay untouched."), /*#__PURE__*/React.createElement(Input, {
    label: "Annual leave",
    value: "24",
    onChange: () => {}
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Sick leave",
    value: "10",
    onChange: () => {}
  }), /*#__PURE__*/React.createElement(Select, {
    label: "Carry-over cap",
    value: "5",
    onChange: () => {},
    placeholder: "",
    options: [{
      value: '0',
      label: 'No carry-over'
    }, {
      value: '5',
      label: 'Up to 5 days'
    }, {
      value: '10',
      label: 'Up to 10 days'
    }]
  })))), confirm && /*#__PURE__*/React.createElement(Modal, {
    title: "Import 214 employees?",
    body: "This adds 198 new people and updates 16 existing records. Opening balances are applied on import; nobody is removed.",
    confirmLabel: "Import 214 employees",
    cancelLabel: "Review the file",
    onCancel: () => setConfirm(false),
    onConfirm: () => {
      setConfirm(false);
      setToast(true);
    }
  }), toast && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      right: '24px',
      bottom: '24px',
      zIndex: 60
    }
  }, /*#__PURE__*/React.createElement(Toast, {
    tone: "success",
    title: "214 employees imported",
    body: "Everyone can sign in now. Balances are set for the 2026 leave year.",
    onDismiss: () => setToast(false)
  })));
}
Object.assign(window, {
  AdminSetup
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/leave/AdminSetup.jsx", error: String((e && e.message) || e) }); }

// ui_kits/leave/AppShell.jsx
try { (() => {
const {
  Icon,
  Avatar,
  Badge
} = window.FiftyFiveLeaveDesignSystem_3d4947;
function NavItem({
  item,
  active,
  onClick
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onClick,
    "aria-current": active ? 'page' : undefined,
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-3)',
      width: '100%',
      minHeight: 'var(--tap-min)',
      padding: '0 var(--space-4)',
      border: 'none',
      borderRadius: 'var(--radius-md)',
      cursor: 'pointer',
      background: active ? 'var(--surface-card)' : 'transparent',
      color: active ? 'var(--text-strong)' : 'var(--text-mute)',
      font: 'inherit',
      fontSize: 'var(--text-small-size)',
      fontWeight: active ? 'var(--weight-bold)' : 'var(--weight-medium)',
      transition: 'background var(--motion-press) var(--motion-ease)'
    }
  }, active && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: 0,
      top: '11px',
      bottom: '11px',
      width: '3px',
      borderRadius: 'var(--radius-full)',
      background: 'var(--action-primary)'
    }
  }), /*#__PURE__*/React.createElement(Icon, {
    name: item.icon,
    size: 19
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      textAlign: 'left'
    }
  }, item.label), item.count ? /*#__PURE__*/React.createElement(Badge, {
    tone: "count"
  }, item.count) : null);
}
function AppShell({
  role,
  onRole,
  nav,
  active,
  onNav,
  theme,
  onTheme,
  title,
  subtitle,
  action,
  children,
  maxWidth
}) {
  const D = window.LEAVE_DATA;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '248px 1fr',
      minHeight: '100%',
      background: 'var(--canvas)'
    }
  }, /*#__PURE__*/React.createElement("aside", {
    style: {
      borderRight: '1px solid var(--hairline)',
      padding: 'var(--space-5) var(--space-4)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-6)',
      position: 'sticky',
      top: 0,
      height: '100vh'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: theme === 'dark' ? '../../assets/logo-dark.svg' : '../../assets/logo.svg',
    alt: "Fifty-five Leave",
    style: {
      height: '26px',
      width: 'auto',
      alignSelf: 'flex-start',
      marginLeft: 'var(--space-2)'
    }
  }), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'grid',
      gap: '2px'
    }
  }, nav.map(it => /*#__PURE__*/React.createElement(NavItem, {
    key: it.id,
    item: it,
    active: it.id === active,
    onClick: () => onNav(it.id)
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'auto',
      display: 'grid',
      gap: 'var(--space-3)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-label-size)',
      fontWeight: 'var(--text-label-weight)',
      letterSpacing: 'var(--text-label-tracking)',
      textTransform: 'uppercase',
      color: 'var(--text-faint)',
      paddingLeft: 'var(--space-4)'
    }
  }, "Viewing as"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '4px',
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-full)',
      padding: '4px'
    }
  }, ['employee', 'manager', 'admin'].map(r => /*#__PURE__*/React.createElement("button", {
    key: r,
    type: "button",
    onClick: () => onRole(r),
    style: {
      flex: 1,
      height: '32px',
      border: 'none',
      borderRadius: 'var(--radius-full)',
      cursor: 'pointer',
      background: role === r ? 'var(--canvas)' : 'transparent',
      color: role === r ? 'var(--text-strong)' : 'var(--text-mute)',
      font: 'inherit',
      fontSize: 'var(--text-caption-size)',
      fontWeight: 'var(--weight-semibold)',
      textTransform: 'capitalize'
    }
  }, r))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-3)',
      padding: 'var(--space-2) var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: D.me.name,
    size: "sm"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-small-size)',
      fontWeight: 'var(--weight-semibold)',
      color: 'var(--text-strong)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, D.me.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-caption-size)',
      color: 'var(--text-faint)'
    }
  }, D.me.role)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onTheme,
    "aria-label": "Switch theme",
    style: {
      border: 'none',
      background: 'transparent',
      cursor: 'pointer',
      color: 'var(--text-mute)',
      padding: '6px'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: theme === 'dark' ? 'sun' : 'moon',
    size: 18
  }))))), /*#__PURE__*/React.createElement("main", {
    style: {
      padding: '40px var(--page-pad-desktop) 80px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: maxWidth || 'var(--content-max)',
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("header", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: 'var(--space-5)',
      marginBottom: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--space-2)'
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--text-heading-xl-size)',
      fontWeight: 'var(--weight-bold)',
      letterSpacing: 'var(--text-heading-xl-tracking)',
      color: 'var(--text-strong)'
    }
  }, title), subtitle && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 'var(--text-body-size)',
      color: 'var(--text-mute)'
    }
  }, subtitle)), action), children)));
}
function Section({
  label,
  action,
  children,
  style
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      marginTop: 'var(--space-section)',
      ...style
    }
  }, (label || action) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 'var(--space-4)',
      marginBottom: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-label-size)',
      fontWeight: 'var(--text-label-weight)',
      letterSpacing: 'var(--text-label-tracking)',
      textTransform: 'uppercase',
      color: 'var(--text-mute)'
    }
  }, label), action), children);
}
Object.assign(window, {
  AppShell,
  Section,
  NavItem
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/leave/AppShell.jsx", error: String((e && e.message) || e) }); }

// ui_kits/leave/ApprovalQueue.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  ApprovalQueueRow,
  FilterChip,
  SearchBar,
  Button,
  Modal,
  Toast,
  EmptyState,
  Skeleton,
  Icon
} = window.FiftyFiveLeaveDesignSystem_3d4947;
function ApprovalQueue() {
  const D = window.LEAVE_DATA;
  const [queue, setQueue] = React.useState(D.queue);
  const [q, setQ] = React.useState('');
  const [filter, setFilter] = React.useState('all');
  const [pending, setPending] = React.useState(null);
  const [toast, setToast] = React.useState(null);
  const visible = queue.filter(r => (filter === 'all' || r.type.toLowerCase().startsWith(filter)) && r.name.toLowerCase().includes(q.toLowerCase()));
  const days = queue.reduce((s, r) => s + r.days, 0);
  const resolve = ok => {
    setQueue(queue.filter(r => r.id !== pending.row.id));
    setToast({
      tone: ok ? 'success' : 'info',
      title: ok ? pending.row.name + "'s leave approved" : pending.row.name + "'s request declined",
      body: ok ? 'They\'ve been told, and the team calendar is updated.' : 'They\'ve been told, with your reason attached.'
    });
    setPending(null);
  };
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.2fr 1fr 1fr',
      gap: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-lg)',
      padding: 'var(--space-6)',
      display: 'grid',
      gap: 'var(--space-3)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-label-size)',
      fontWeight: 'var(--text-label-weight)',
      letterSpacing: 'var(--text-label-tracking)',
      textTransform: 'uppercase',
      color: 'var(--text-mute)'
    }
  }, "Waiting on you"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 'var(--space-2)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--text-display-size)',
      fontWeight: 'var(--weight-bold)',
      letterSpacing: 'var(--text-display-tracking)',
      lineHeight: 1.05,
      color: 'var(--text-strong)'
    }
  }, queue.length), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-heading-md-size)',
      fontWeight: 'var(--weight-semibold)',
      color: 'var(--text-body)'
    }
  }, queue.length === 1 ? 'request' : 'requests')), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-small-size)',
      color: 'var(--text-mute)'
    }
  }, days, " days total \xB7 oldest waiting 2 days")), /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--hairline)',
      padding: 'var(--space-6)',
      display: 'grid',
      gap: 'var(--space-3)',
      alignContent: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-label-size)',
      fontWeight: 'var(--text-label-weight)',
      letterSpacing: 'var(--text-label-tracking)',
      textTransform: 'uppercase',
      color: 'var(--text-mute)'
    }
  }, "Away next week"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--text-heading-xl-size)',
      fontWeight: 'var(--weight-bold)',
      letterSpacing: 'var(--text-heading-xl-tracking)',
      color: 'var(--text-strong)'
    }
  }, "3 of 6"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-small-size)',
      color: 'var(--text-mute)'
    }
  }, "Cover holds, but only just.")), /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--hairline)',
      padding: 'var(--space-6)',
      display: 'grid',
      gap: 'var(--space-3)',
      alignContent: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-label-size)',
      fontWeight: 'var(--text-label-weight)',
      letterSpacing: 'var(--text-label-tracking)',
      textTransform: 'uppercase',
      color: 'var(--text-mute)'
    }
  }, "Approved this month"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--text-heading-xl-size)',
      fontWeight: 'var(--weight-bold)',
      letterSpacing: 'var(--text-heading-xl-tracking)',
      color: 'var(--text-strong)'
    }
  }, "11 days"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-small-size)',
      color: 'var(--text-mute)'
    }
  }, "Across 4 people."))), /*#__PURE__*/React.createElement(Section, {
    label: "The queue",
    action: /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 'var(--space-2)',
        alignItems: 'center'
      }
    }, [['all', 'All'], ['annual', 'Annual'], ['sick', 'Sick'], ['unpaid', 'Unpaid']].map(([k, l]) => /*#__PURE__*/React.createElement(FilterChip, {
      key: k,
      label: l,
      active: filter === k,
      onClick: () => setFilter(k)
    })), /*#__PURE__*/React.createElement(SearchBar, {
      value: q,
      onChange: e => setQ(e.target.value),
      onClear: () => setQ(''),
      placeholder: "Search people",
      style: {
        width: '220px'
      }
    }))
  }, visible.length ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--gutter-list)'
    }
  }, visible.map(r => /*#__PURE__*/React.createElement(ApprovalQueueRow, _extends({
    key: r.id
  }, r, {
    onApprove: () => setPending({
      row: r,
      ok: true
    }),
    onDecline: () => setPending({
      row: r,
      ok: false
    })
  })))) : /*#__PURE__*/React.createElement(EmptyState, {
    title: "You're all caught up",
    body: "Nothing is waiting on you. New requests land here the moment your team submits them."
  })), /*#__PURE__*/React.createElement(Section, {
    label: "Recently decided"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--gutter-list)'
    }
  }, D.resolved.map(r => /*#__PURE__*/React.createElement(ApprovalQueueRow, _extends({
    key: r.id
  }, r, {
    style: {
      background: 'transparent',
      borderBottom: '1px solid var(--hairline)',
      borderRadius: 0,
      padding: 'var(--space-4) 0'
    }
  }))))), pending && /*#__PURE__*/React.createElement(Modal, {
    title: pending.ok ? 'Approve ' + pending.row.name.split(' ')[0] + "'s leave?" : 'Decline ' + pending.row.name.split(' ')[0] + "'s request?",
    body: pending.ok ? pending.row.name + ' will be marked away ' + pending.row.dates + ' and their balance drops by ' + pending.row.days + ' days. They\'ll be notified straight away.' : 'Tell ' + pending.row.name.split(' ')[0] + ' why, so they can plan around it. They\'ll see your reason with the decision.',
    tone: pending.ok ? 'primary' : 'danger',
    confirmLabel: pending.ok ? 'Approve' : 'Decline',
    cancelLabel: "Not yet",
    onCancel: () => setPending(null),
    onConfirm: () => resolve(pending.ok)
  }), toast && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      right: '24px',
      bottom: '24px',
      zIndex: 60
    }
  }, /*#__PURE__*/React.createElement(Toast, {
    tone: toast.tone,
    title: toast.title,
    body: toast.body,
    onDismiss: () => setToast(null)
  })));
}
Object.assign(window, {
  ApprovalQueue
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/leave/ApprovalQueue.jsx", error: String((e && e.message) || e) }); }

// ui_kits/leave/EmployeeDashboard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  BalanceCard,
  RequestRow,
  StatusPill,
  Button,
  Select,
  DatePicker,
  Radio,
  Input,
  Checkbox,
  FilterChip,
  Icon,
  Avatar,
  EmptyState,
  Toast,
  Modal
} = window.FiftyFiveLeaveDesignSystem_3d4947;
function RequestForm({
  onSubmit
}) {
  const [type, setType] = React.useState('annual');
  const [range, setRange] = React.useState({
    start: 12,
    end: 16
  });
  const [part, setPart] = React.useState('full');
  const [note, setNote] = React.useState('');
  const [notify, setNotify] = React.useState(true);
  const days = range.start && range.end ? 5 : range.start ? 1 : 0;
  const overlap = range.start === 3;
  return /*#__PURE__*/React.createElement("form", {
    onSubmit: e => {
      e.preventDefault();
      onSubmit(days);
    },
    style: {
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-lg)',
      padding: 'var(--space-6)',
      display: 'grid',
      gap: 'var(--space-5)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-heading-lg-size)',
      fontWeight: 'var(--weight-semibold)',
      letterSpacing: '-0.4px',
      color: 'var(--text-strong)'
    }
  }, "Request time off"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 'var(--space-4)',
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement(Select, {
    label: "Leave type",
    value: type,
    onChange: e => setType(e.target.value),
    placeholder: "",
    options: [{
      value: 'annual',
      label: 'Annual leave'
    }, {
      value: 'sick',
      label: 'Sick leave'
    }, {
      value: 'unpaid',
      label: 'Unpaid leave'
    }, {
      value: 'parental',
      label: 'Parental leave'
    }]
  }), /*#__PURE__*/React.createElement(DatePicker, {
    start: range.start,
    end: range.end,
    onChange: setRange,
    month: 7,
    year: 2026,
    workingDays: overlap ? undefined : days,
    error: overlap ? 'These dates overlap a request you already have — check your history before submitting.' : undefined
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-small-size)',
      fontWeight: 'var(--weight-semibold)',
      color: 'var(--text-strong)',
      marginBottom: 'var(--space-1)'
    }
  }, "Day part"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-5)'
    }
  }, /*#__PURE__*/React.createElement(Radio, {
    name: "part",
    value: "full",
    checked: part === 'full',
    onChange: setPart,
    label: "Full days"
  }), /*#__PURE__*/React.createElement(Radio, {
    name: "part",
    value: "am",
    checked: part === 'am',
    onChange: setPart,
    label: "Morning only"
  }), /*#__PURE__*/React.createElement(Radio, {
    name: "part",
    value: "pm",
    checked: part === 'pm',
    onChange: setPart,
    label: "Afternoon only"
  }))), /*#__PURE__*/React.createElement(Input, {
    label: "Note for Ravi",
    placeholder: "Optional \u2014 anything your manager should know",
    value: note,
    onChange: e => setNote(e.target.value)
  }), /*#__PURE__*/React.createElement(Checkbox, {
    checked: notify,
    onChange: setNotify,
    label: "Tell my team in the channel",
    description: "Posts the dates to #engineering when Ravi approves."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 'var(--space-4)',
      paddingTop: 'var(--space-2)',
      borderTop: '1px solid var(--hairline)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-small-size)',
      color: 'var(--text-mute)'
    }
  }, /*#__PURE__*/React.createElement("strong", {
    style: {
      fontWeight: 'var(--weight-semibold)',
      color: 'var(--text-strong)'
    }
  }, days, " days"), " \u2014 leaves you 7.5 of 24"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    type: "submit",
    disabled: overlap || !days
  }, "Submit request")));
}
function AwayList() {
  const rows = [['Dana Wells', 'Parental leave', 'Back 29 Sep', 'var(--c-leave-parental)'], ['Sam Okoye', 'Sick leave', 'Back tomorrow', 'var(--c-leave-sick)'], ['Alex Byrne', 'Annual leave', 'Back Monday', 'var(--c-leave-annual)']];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-label-size)',
      fontWeight: 'var(--text-label-weight)',
      letterSpacing: 'var(--text-label-tracking)',
      textTransform: 'uppercase',
      color: 'var(--text-mute)'
    }
  }, "Away this week"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--gutter-list)'
    }
  }, rows.map(([n, t, back, c]) => /*#__PURE__*/React.createElement("div", {
    key: n,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-3)',
      padding: 'var(--space-3) 0',
      borderBottom: '1px solid var(--hairline)'
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: n,
    size: "sm"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-small-size)',
      fontWeight: 'var(--weight-semibold)',
      color: 'var(--text-strong)'
    }
  }, n), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-caption-size)',
      color: 'var(--text-mute)'
    }
  }, t)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-caption-size)',
      color: 'var(--text-faint)',
      whiteSpace: 'nowrap'
    }
  }, back), /*#__PURE__*/React.createElement("span", {
    style: {
      width: '6px',
      height: '28px',
      borderRadius: 'var(--radius-full)',
      background: c
    }
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-md)',
      padding: 'var(--space-4)',
      display: 'grid',
      gap: '4px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-small-size)',
      fontWeight: 'var(--weight-semibold)',
      color: 'var(--text-strong)'
    }
  }, "Next company holiday"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-small-size)',
      color: 'var(--text-mute)'
    }
  }, "Independence day \u2014 Saturday 15 August. It doesn't count against your balance.")));
}
function EmployeeDashboard() {
  const D = window.LEAVE_DATA;
  const [filter, setFilter] = React.useState('all');
  const [toast, setToast] = React.useState(null);
  const [confirm, setConfirm] = React.useState(null);
  const rows = D.history.filter(h => filter === 'all' || h.status === filter);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(280px, 1.35fr) minmax(190px, 1fr) minmax(190px, 1fr)',
      gap: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement(BalanceCard, {
    label: "Annual leave",
    remaining: 12.5,
    unit: "days left",
    entitled: 24,
    used: 9.5,
    pending: 2,
    footnote: "Leave year 1 Jan \u2013 31 Dec 2026"
  }), /*#__PURE__*/React.createElement(BalanceCard, {
    size: "md",
    label: "Sick leave",
    remaining: 7,
    unit: "days left",
    entitled: 10,
    used: 3
  }), /*#__PURE__*/React.createElement(BalanceCard, {
    size: "md",
    label: "Unpaid leave",
    remaining: 5,
    unit: "days left",
    entitled: 5,
    used: 0
  })), /*#__PURE__*/React.createElement(Section, {
    style: {
      marginTop: 'var(--space-section)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(420px, 1.6fr) minmax(280px, 1fr)',
      gap: 'var(--space-6)',
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement(RequestForm, {
    onSubmit: d => setConfirm(d)
  }), /*#__PURE__*/React.createElement(AwayList, null))), /*#__PURE__*/React.createElement(Section, {
    label: "Your requests",
    action: /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 'var(--space-2)'
      }
    }, [['all', 'All'], ['pending', 'Pending'], ['approved', 'Approved'], ['declined', 'Declined']].map(([k, l]) => /*#__PURE__*/React.createElement(FilterChip, {
      key: k,
      label: l,
      active: filter === k,
      onClick: () => setFilter(k)
    })))
  }, rows.length ? rows.map((r, i) => /*#__PURE__*/React.createElement(RequestRow, _extends({
    key: i
  }, r, {
    onClick: () => {}
  }))) : /*#__PURE__*/React.createElement(EmptyState, {
    icon: "file",
    title: "Nothing here yet",
    body: "No requests match that filter. Clear it to see your whole year.",
    actionLabel: "Show all requests",
    onAction: () => setFilter('all')
  })), confirm != null && /*#__PURE__*/React.createElement(Modal, {
    title: "Submit 5 days of annual leave?",
    body: "12 \u2013 16 August goes to Ravi Menon for approval. Your balance drops to 7.5 days once he approves.",
    confirmLabel: "Submit request",
    cancelLabel: "Keep editing",
    onCancel: () => setConfirm(null),
    onConfirm: () => {
      setConfirm(null);
      setToast(true);
    }
  }), toast && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      right: '24px',
      bottom: '24px',
      zIndex: 60
    }
  }, /*#__PURE__*/React.createElement(Toast, {
    tone: "success",
    title: "Request submitted",
    body: "Ravi has it now. You'll hear back here and by email.",
    actionLabel: "Withdraw request",
    onDismiss: () => setToast(false)
  })));
}
Object.assign(window, {
  EmployeeDashboard,
  RequestForm,
  AwayList
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/leave/EmployeeDashboard.jsx", error: String((e && e.message) || e) }); }

// ui_kits/leave/MobileEmployee.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  BalanceCard,
  RequestRow,
  Button,
  BottomNav,
  StatusPill,
  Icon,
  Avatar,
  FilterChip
} = window.FiftyFiveLeaveDesignSystem_3d4947;
function Phone({
  children,
  nav,
  tab,
  onTab,
  theme
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: '390px',
      height: '780px',
      borderRadius: '38px',
      border: '1px solid var(--hairline)',
      background: 'var(--canvas)',
      overflow: 'hidden',
      display: 'grid',
      gridTemplateRows: '1fr auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      overflow: 'auto',
      padding: '28px var(--page-pad-mobile) var(--space-5)'
    }
  }, children), /*#__PURE__*/React.createElement(BottomNav, {
    items: nav,
    active: tab,
    onChange: onTab
  }));
}
function MobileEmployee({
  theme
}) {
  const D = window.LEAVE_DATA;
  const [tab, setTab] = React.useState('home');
  const nav = [{
    id: 'home',
    label: 'Home',
    icon: 'home'
  }, {
    id: 'requests',
    label: 'Requests',
    icon: 'file'
  }, {
    id: 'calendar',
    label: 'Calendar',
    icon: 'calendar'
  }];
  return /*#__PURE__*/React.createElement(Phone, {
    nav: nav,
    tab: tab,
    onTab: setTab,
    theme: theme
  }, tab === 'home' && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--space-5)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: theme === 'dark' ? '../../assets/logo-dark.svg' : '../../assets/logo.svg',
    alt: "Fifty-five Leave",
    style: {
      height: '22px'
    }
  }), /*#__PURE__*/React.createElement(Avatar, {
    name: D.me.name,
    size: "sm"
  })), /*#__PURE__*/React.createElement(BalanceCard, {
    label: "Annual leave",
    remaining: 12.5,
    unit: "days left",
    entitled: 24,
    used: 9.5,
    pending: 2
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    fullWidth: true,
    icon: "plus"
  }, "Request time off"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--space-3)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-label-size)',
      fontWeight: 'var(--text-label-weight)',
      letterSpacing: 'var(--text-label-tracking)',
      textTransform: 'uppercase',
      color: 'var(--text-mute)'
    }
  }, "Away this week"), [['Dana Wells', 'Parental leave'], ['Sam Okoye', 'Sick leave']].map(([n, t]) => /*#__PURE__*/React.createElement("div", {
    key: n,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-3)',
      padding: 'var(--space-2) 0',
      borderBottom: '1px solid var(--hairline)'
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: n,
    size: "sm"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontSize: 'var(--text-small-size)',
      fontWeight: 'var(--weight-semibold)',
      color: 'var(--text-strong)'
    }
  }, n), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-caption-size)',
      color: 'var(--text-mute)'
    }
  }, t)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--space-2)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-label-size)',
      fontWeight: 'var(--text-label-weight)',
      letterSpacing: 'var(--text-label-tracking)',
      textTransform: 'uppercase',
      color: 'var(--text-mute)'
    }
  }, "Latest request"), /*#__PURE__*/React.createElement(RequestRow, {
    dates: "12 \u2013 16 August",
    type: "Annual leave",
    days: 5,
    status: "pending",
    onClick: () => {}
  }))), tab === 'requests' && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--text-heading-xl-size)',
      fontWeight: 'var(--weight-bold)',
      letterSpacing: 'var(--text-heading-xl-tracking)',
      color: 'var(--text-strong)'
    }
  }, "Your requests"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-2)',
      overflow: 'auto'
    }
  }, /*#__PURE__*/React.createElement(FilterChip, {
    label: "All",
    active: true
  }), /*#__PURE__*/React.createElement(FilterChip, {
    label: "Pending"
  }), /*#__PURE__*/React.createElement(FilterChip, {
    label: "Approved"
  })), /*#__PURE__*/React.createElement("div", null, D.history.map((r, i) => /*#__PURE__*/React.createElement(RequestRow, _extends({
    key: i
  }, r, {
    onClick: () => {}
  }))))), tab === 'calendar' && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--text-heading-xl-size)',
      fontWeight: 'var(--weight-bold)',
      letterSpacing: 'var(--text-heading-xl-tracking)',
      color: 'var(--text-strong)'
    }
  }, "Who's away"), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-lg)',
      padding: 'var(--space-5)',
      display: 'grid',
      gap: 'var(--space-2)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-label-size)',
      fontWeight: 'var(--text-label-weight)',
      letterSpacing: 'var(--text-label-tracking)',
      textTransform: 'uppercase',
      color: 'var(--text-mute)'
    }
  }, "This week"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--text-display-size)',
      fontWeight: 'var(--weight-bold)',
      letterSpacing: 'var(--text-display-tracking)',
      lineHeight: 1.05,
      color: 'var(--text-strong)'
    }
  }, "3 away"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-small-size)',
      color: 'var(--text-mute)'
    }
  }, "of 6 in your team")), D.absences.slice(0, 5).map(a => /*#__PURE__*/React.createElement("div", {
    key: a.name,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-3)',
      padding: 'var(--space-3) 0',
      borderBottom: '1px solid var(--hairline)'
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: a.name,
    size: "sm"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-small-size)',
      fontWeight: 'var(--weight-semibold)',
      color: 'var(--text-strong)'
    }
  }, a.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-caption-size)',
      color: 'var(--text-mute)'
    }
  }, a.type)), /*#__PURE__*/React.createElement("span", {
    style: {
      height: '22px',
      minWidth: '58px',
      borderRadius: 'var(--radius-full)',
      background: a.color,
      color: '#fff',
      fontSize: 'var(--text-caption-size)',
      fontWeight: 'var(--weight-semibold)',
      display: 'grid',
      placeItems: 'center',
      padding: '0 10px'
    }
  }, a.start, "\u2013", a.end, " Aug")))));
}
Object.assign(window, {
  MobileEmployee,
  Phone
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/leave/MobileEmployee.jsx", error: String((e && e.message) || e) }); }

// ui_kits/leave/SignIn.jsx
try { (() => {
const {
  Button,
  Input,
  Icon
} = window.FiftyFiveLeaveDesignSystem_3d4947;
function SignIn({
  onSignIn,
  theme,
  onTheme
}) {
  const [email, setEmail] = React.useState('priya.raman@fiftyfive.example');
  const [pw, setPw] = React.useState('••••••••••');
  const [err, setErr] = React.useState('');
  const submit = e => {
    e.preventDefault();
    if (!pw) {
      setErr("Enter your password to continue. Use your usual work login.");
      return;
    }
    onSignIn();
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: '100vh',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      background: 'var(--canvas)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      alignContent: 'center',
      justifyItems: 'start',
      gap: 'var(--space-5)',
      padding: '0 80px'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: theme === 'dark' ? '../../assets/logo-dark.svg' : '../../assets/logo.svg',
    alt: "Fifty-five Leave",
    style: {
      height: '30px'
    }
  }), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--text-heading-xl-size)',
      fontWeight: 'var(--weight-bold)',
      letterSpacing: 'var(--text-heading-xl-tracking)',
      color: 'var(--text-strong)'
    }
  }, "Sign in to book time off"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      maxWidth: '38ch',
      color: 'var(--text-mute)'
    }
  }, "Use the work account you sign in to everything else with. Your balance and history are already waiting."), /*#__PURE__*/React.createElement("form", {
    onSubmit: submit,
    style: {
      display: 'grid',
      gap: 'var(--space-4)',
      width: '100%',
      maxWidth: '380px',
      marginTop: 'var(--space-2)'
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Work email",
    value: email,
    onChange: e => setEmail(e.target.value)
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Password",
    type: "password",
    value: pw,
    onChange: e => {
      setPw(e.target.value);
      setErr('');
    },
    error: err
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    type: "submit",
    fullWidth: true
  }, "Sign in"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => e.preventDefault(),
    style: {
      fontSize: 'var(--text-small-size)',
      justifySelf: 'start'
    }
  }, "I've forgotten my password"))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-card)',
      display: 'grid',
      alignContent: 'center',
      gap: 'var(--space-5)',
      padding: '0 80px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-label-size)',
      fontWeight: 'var(--text-label-weight)',
      letterSpacing: 'var(--text-label-tracking)',
      textTransform: 'uppercase',
      color: 'var(--text-mute)'
    }
  }, "Away today"), [['Dana Wells', 'Parental leave', 'var(--c-leave-parental)'], ['Sam Okoye', 'Sick leave', 'var(--c-leave-sick)'], ['Alex Byrne', 'Annual leave', 'var(--c-leave-annual)']].map(([n, t, c]) => /*#__PURE__*/React.createElement("div", {
    key: n,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-3)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: '8px',
      height: '8px',
      borderRadius: 'var(--radius-full)',
      background: c
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-heading-md-size)',
      fontWeight: 'var(--weight-semibold)',
      color: 'var(--text-strong)'
    }
  }, n), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-small-size)',
      color: 'var(--text-mute)'
    }
  }, t))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onTheme,
    style: {
      justifySelf: 'start',
      marginTop: 'var(--space-5)',
      display: 'inline-flex',
      gap: '8px',
      alignItems: 'center',
      border: 'none',
      background: 'var(--canvas)',
      borderRadius: 'var(--radius-full)',
      height: '36px',
      padding: '0 16px',
      cursor: 'pointer',
      font: 'inherit',
      fontSize: 'var(--text-small-size)',
      fontWeight: 'var(--weight-semibold)',
      color: 'var(--text-body)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: theme === 'dark' ? 'sun' : 'moon',
    size: 16
  }), theme === 'dark' ? 'Light' : 'Dark', " mode")));
}
Object.assign(window, {
  SignIn
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/leave/SignIn.jsx", error: String((e && e.message) || e) }); }

// ui_kits/leave/TeamCalendarScreen.jsx
try { (() => {
const {
  TeamCalendar,
  SearchBar,
  FilterChip,
  Button,
  Icon,
  Avatar,
  Badge
} = window.FiftyFiveLeaveDesignSystem_3d4947;
function Legend() {
  const items = [['Annual leave', 'annual'], ['Sick leave', 'sick'], ['Parental leave', 'parental'], ['Unpaid leave', 'unpaid'], ['Company holiday', 'holiday']];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-5)',
      flexWrap: 'wrap'
    }
  }, items.map(([l, k]) => /*#__PURE__*/React.createElement("span", {
    key: k,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 'var(--space-2)',
      fontSize: 'var(--text-small-size)',
      color: 'var(--text-mute)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: '18px',
      height: '8px',
      borderRadius: 'var(--radius-full)',
      background: 'var(--c-leave-' + k + ')'
    }
  }), l)));
}
function TeamCalendarScreen() {
  const D = window.LEAVE_DATA;
  const [q, setQ] = React.useState('');
  const [type, setType] = React.useState('all');
  const entries = D.absences.filter(a => (type === 'all' || a.type.toLowerCase().startsWith(type)) && a.name.toLowerCase().includes(q.toLowerCase()));
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr 1fr',
      gap: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-lg)',
      padding: 'var(--space-6)',
      display: 'grid',
      gap: 'var(--space-3)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-label-size)',
      fontWeight: 'var(--text-label-weight)',
      letterSpacing: 'var(--text-label-tracking)',
      textTransform: 'uppercase',
      color: 'var(--text-mute)'
    }
  }, "Out this week"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 'var(--space-2)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--text-display-size)',
      fontWeight: 'var(--weight-bold)',
      letterSpacing: 'var(--text-display-tracking)',
      lineHeight: 1.05,
      color: 'var(--text-strong)'
    }
  }, "3"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-heading-md-size)',
      fontWeight: 'var(--weight-semibold)',
      color: 'var(--text-body)'
    }
  }, "of 6 people")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '-6px',
      alignItems: 'center'
    }
  }, ['Priya Raman', 'Sam Okoye', 'Dana Wells'].map((n, i) => /*#__PURE__*/React.createElement(Avatar, {
    key: n,
    name: n,
    size: "sm",
    style: {
      marginLeft: i ? '-8px' : 0
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'var(--space-3)',
      fontSize: 'var(--text-small-size)',
      color: 'var(--text-mute)'
    }
  }, "Cover holds."))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--hairline)',
      padding: 'var(--space-6)',
      display: 'grid',
      gap: 'var(--space-2)',
      alignContent: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-label-size)',
      fontWeight: 'var(--text-label-weight)',
      letterSpacing: 'var(--text-label-tracking)',
      textTransform: 'uppercase',
      color: 'var(--text-mute)'
    }
  }, "Busiest day"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--text-heading-xl-size)',
      fontWeight: 'var(--weight-bold)',
      letterSpacing: 'var(--text-heading-xl-tracking)',
      color: 'var(--text-strong)'
    }
  }, "Thu 20 Aug"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-small-size)',
      color: 'var(--text-mute)'
    }
  }, "4 people away, one on a half day.")), /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--hairline)',
      padding: 'var(--space-6)',
      display: 'grid',
      gap: 'var(--space-2)',
      alignContent: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-label-size)',
      fontWeight: 'var(--text-label-weight)',
      letterSpacing: 'var(--text-label-tracking)',
      textTransform: 'uppercase',
      color: 'var(--text-mute)'
    }
  }, "Company holiday"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--text-heading-xl-size)',
      fontWeight: 'var(--weight-bold)',
      letterSpacing: 'var(--text-heading-xl-tracking)',
      color: 'var(--text-strong)'
    }
  }, "Sat 15 Aug"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-small-size)',
      color: 'var(--text-mute)'
    }
  }, "Independence day. Not deducted."))), /*#__PURE__*/React.createElement(Section, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 'var(--space-4)',
      marginBottom: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-3)'
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": "Previous month",
    style: {
      width: '36px',
      height: '36px',
      borderRadius: 'var(--radius-full)',
      border: 'none',
      background: 'var(--surface-card)',
      display: 'grid',
      placeItems: 'center',
      cursor: 'pointer',
      color: 'var(--text-body)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "chevronLeft",
    size: 18
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-heading-lg-size)',
      fontWeight: 'var(--weight-semibold)',
      letterSpacing: '-0.4px',
      color: 'var(--text-strong)'
    }
  }, "August 2026"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": "Next month",
    style: {
      width: '36px',
      height: '36px',
      borderRadius: 'var(--radius-full)',
      border: 'none',
      background: 'var(--surface-card)',
      display: 'grid',
      placeItems: 'center',
      cursor: 'pointer',
      color: 'var(--text-body)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "chevronRight",
    size: 18
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-2)',
      alignItems: 'center'
    }
  }, [['all', 'Everyone'], ['annual', 'Annual'], ['sick', 'Sick'], ['parental', 'Parental']].map(([k, l]) => /*#__PURE__*/React.createElement(FilterChip, {
    key: k,
    label: l,
    active: type === k,
    onClick: () => setType(k)
  })), /*#__PURE__*/React.createElement(SearchBar, {
    value: q,
    onChange: e => setQ(e.target.value),
    onClear: () => setQ(''),
    placeholder: "Search people",
    style: {
      width: '200px'
    }
  }))), /*#__PURE__*/React.createElement(TeamCalendar, {
    year: 2026,
    month: 7,
    entries: entries
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement(Legend, null))));
}
Object.assign(window, {
  TeamCalendarScreen,
  Legend
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/leave/TeamCalendarScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/leave/data.js
try { (() => {
window.LEAVE_DATA = {
  me: {
    name: 'Priya Raman',
    role: 'Engineering',
    manager: 'Ravi Menon'
  },
  balances: [{
    key: 'annual',
    label: 'Annual leave',
    remaining: 12.5,
    entitled: 24,
    used: 9.5,
    pending: 2
  }, {
    key: 'sick',
    label: 'Sick leave',
    remaining: 7,
    entitled: 10,
    used: 3,
    pending: 0
  }, {
    key: 'unpaid',
    label: 'Unpaid leave',
    remaining: 5,
    entitled: 5,
    used: 0,
    pending: 0
  }],
  history: [{
    dates: '12 – 16 August',
    type: 'Annual leave',
    days: 5,
    status: 'pending'
  }, {
    dates: '3 July',
    type: 'Sick leave',
    days: 1,
    status: 'approved'
  }, {
    dates: '19 – 20 June',
    type: 'Annual leave',
    days: 2,
    status: 'approved'
  }, {
    dates: '24 – 25 April',
    type: 'Unpaid leave',
    days: 2,
    status: 'declined',
    note: 'Team below cover'
  }, {
    dates: '13 March',
    type: 'Annual leave',
    days: 0.5,
    status: 'approved',
    note: 'Half day'
  }],
  queue: [{
    id: 1,
    name: 'Priya Raman',
    role: 'Engineering',
    dates: '12 – 16 August',
    days: 5,
    type: 'Annual leave',
    coverage: '2 of 6 already away that week'
  }, {
    id: 2,
    name: 'Sam Okoye',
    role: 'Design',
    dates: '10 – 11 August',
    days: 2,
    type: 'Sick leave',
    coverage: 'Full cover — nobody else away'
  }, {
    id: 3,
    name: 'Tom Ibbotson',
    role: 'Engineering',
    dates: '20 August',
    days: 0.5,
    type: 'Annual leave',
    coverage: 'Half day, afternoon'
  }, {
    id: 4,
    name: 'Mei Chen',
    role: 'Support',
    dates: '24 – 26 August',
    days: 3,
    type: 'Unpaid leave',
    coverage: 'Overlaps the release window'
  }],
  resolved: [{
    id: 5,
    name: 'Dana Wells',
    role: 'Product',
    dates: '17 Aug – 28 Sep',
    days: 30,
    type: 'Parental leave',
    status: 'approved'
  }, {
    id: 6,
    name: 'Alex Byrne',
    role: 'Support',
    dates: '4 – 8 August',
    days: 5,
    type: 'Annual leave',
    status: 'declined'
  }],
  absences: [{
    name: 'Priya Raman',
    start: 12,
    end: 16,
    type: 'Annual leave',
    color: 'var(--c-leave-annual)'
  }, {
    name: 'Sam Okoye',
    start: 10,
    end: 11,
    type: 'Sick leave',
    color: 'var(--c-leave-sick)'
  }, {
    name: 'Dana Wells',
    start: 17,
    end: 28,
    type: 'Parental leave',
    color: 'var(--c-leave-parental)'
  }, {
    name: 'Tom Ibbotson',
    start: 20,
    end: 20,
    type: 'Annual leave',
    color: 'var(--c-leave-annual)',
    half: true
  }, {
    name: 'Independence day',
    start: 15,
    end: 15,
    type: 'Company holiday',
    color: 'var(--c-leave-holiday)'
  }, {
    name: 'Mei Chen',
    start: 24,
    end: 26,
    type: 'Unpaid leave',
    color: 'var(--c-leave-unpaid)'
  }, {
    name: 'Alex Byrne',
    start: 4,
    end: 6,
    type: 'Annual leave',
    color: 'var(--c-leave-annual)'
  }],
  leaveTypes: [{
    name: 'Annual leave',
    days: 24,
    accrual: 'Granted 1 January',
    carry: true,
    active: true
  }, {
    name: 'Sick leave',
    days: 10,
    accrual: 'Granted 1 January',
    carry: false,
    active: true
  }, {
    name: 'Parental leave',
    days: 90,
    accrual: 'On request',
    carry: false,
    active: true
  }, {
    name: 'Unpaid leave',
    days: 5,
    accrual: 'On request',
    carry: false,
    active: false
  }]
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/leave/data.js", error: String((e && e.message) || e) }); }

__ds_ns.ApprovalQueueRow = __ds_scope.ApprovalQueueRow;

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.BalanceCard = __ds_scope.BalanceCard;

__ds_ns.RequestRow = __ds_scope.RequestRow;

__ds_ns.Skeleton = __ds_scope.Skeleton;

__ds_ns.StatusPill = __ds_scope.StatusPill;

__ds_ns.TeamCalendar = __ds_scope.TeamCalendar;

__ds_ns.EmptyState = __ds_scope.EmptyState;

__ds_ns.Modal = __ds_scope.Modal;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.DatePicker = __ds_scope.DatePicker;

__ds_ns.FileUpload = __ds_scope.FileUpload;

__ds_ns.FilterChip = __ds_scope.FilterChip;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.SearchBar = __ds_scope.SearchBar;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Toggle = __ds_scope.Toggle;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.BottomNav = __ds_scope.BottomNav;

})();
