/*
 * Communications windows (C-2, C-3, S9, S89).
 *
 * The orbit defines the cycle and the duration of the window; the health of the
 * antenna and of the comms system defines the useful bandwidth. With low
 * bandwidth one has to choose which data gets transmitted (C-3).
 *
 * Everything here is measured in MISSION HOURS, not minutes (S89). With 15 s per
 * mission day a 10-minute window lasted 0.10 real seconds: finite, correct, and
 * unusable. Hours are the unit the clock already speaks, so a window and an action
 * duration can be compared.
 */
(function (global, factory) {
  'use strict';
  if (typeof module === 'object' && typeof module.exports === 'object') {
    module.exports = factory();
  } else {
    var GS = (global.GS = global.GS || {});
    GS.core = GS.core || {};
    GS.core.comms = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var DEFAULT_WINDOW_HOURS = 4;
  var DEFAULT_CYCLE_HOURS = 24;
  var HOURS_PER_DAY = 24;

  function clamp(value, min, max) {
    var n = Number(value);
    if (!isFinite(n)) return min;
    return Math.min(max, Math.max(min, n));
  }

  /**
   * Window specification in mission hours, accepting the old minute fields so a
   * config that was not migrated still works.
   */
  function windowSpec(orbit) {
    var spec = (orbit && orbit.comms) || {};
    return {
      continuous: !!spec.continuous,
      windowHours: spec.continuous
        ? HOURS_PER_DAY
        : isFinite(spec.windowHours)
          ? spec.windowHours
          : isFinite(spec.windowMinutes)
            ? spec.windowMinutes / 60
            : DEFAULT_WINDOW_HOURS,
      cycleHours: spec.continuous
        ? 0
        : isFinite(spec.cycleHours)
          ? spec.cycleHours
          : isFinite(spec.cycleMinutes)
            ? spec.cycleMinutes / 60
            : DEFAULT_CYCLE_HOURS,
      bandwidthFactor: spec.bandwidthFactor === undefined ? 1 : spec.bandwidthFactor
    };
  }

  /**
   * State of the link window at a given mission hour.
   * @param {Object} ctx `{orbit, hours, antennaHealth, commsHealth}`
   * @returns {{open:boolean, bandwidth:number, fraction:number, windowHours:number,
   *   cycleHours:number, nextOpenInHours:number, hoursLeftInWindow:number}}
   */
  function windowState(ctx) {
    var context = ctx || {};
    var spec = windowSpec(context.orbit);
    var hours = isFinite(context.hours) ? context.hours : 0;
    var antenna = clamp(isFinite(context.antennaHealth) ? context.antennaHealth : 100, 0, 100) / 100;
    var comms = clamp(isFinite(context.commsHealth) ? context.commsHealth : 100, 0, 100) / 100;
    // A degraded antenna does not reach the nominal bandwidth (V-7, C-2).
    var quality = Math.min(antenna, comms);
    var factor = clamp(spec.bandwidthFactor * quality, 0, 1);

    if (spec.continuous) {
      return {
        open: true,
        bandwidth: factor,
        fraction: factor,
        windowHours: HOURS_PER_DAY,
        cycleHours: 0,
        nextOpenInHours: 0,
        hoursLeftInWindow: HOURS_PER_DAY
      };
    }

    var cycleHours = Math.max(spec.windowHours, spec.cycleHours, 0.01);
    var position = hours % cycleHours;
    var open = position < spec.windowHours;
    var nextOpenInHours = open ? 0 : Math.ceil((cycleHours - position) * 100) / 100;
    return {
      open: open,
      bandwidth: open ? factor : 0,
      fraction: factor,
      windowHours: spec.windowHours,
      cycleHours: cycleHours,
      nextOpenInHours: nextOpenInHours,
      // How long the current window still has to run, in mission hours (S91): a transfer
      // that needs more than this is cut when the window closes.
      hoursLeftInWindow: open ? spec.windowHours - position : 0
    };
  }

  function canTransmit(ctx) {
    return windowState(ctx).open;
  }

  /**
   * Total transmission capacity of a window, expressed in data units.
   * Bandwidth is combined with the duration of the window so that low orbits
   * transmit little and often and high orbits a lot at once.
   */
  function windowCapacity(ctx) {
    var state = windowState(ctx);
    if (!state.open) return 0;
    return Math.round(state.bandwidth * state.windowHours * 12 * 10) / 10;
  }

  return {
    windowState: windowState,
    canTransmit: canTransmit,
    windowCapacity: windowCapacity,
    windowSpec: windowSpec
  };
});
