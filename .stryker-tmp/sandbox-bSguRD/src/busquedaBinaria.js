// @ts-nocheck
function stryNS_9fa48() {
  var g = typeof globalThis === 'object' && globalThis && globalThis.Math === Math && globalThis || new Function("return this")();
  var ns = g.__stryker__ || (g.__stryker__ = {});
  if (ns.activeMutant === undefined && g.process && g.process.env && g.process.env.__STRYKER_ACTIVE_MUTANT__) {
    ns.activeMutant = g.process.env.__STRYKER_ACTIVE_MUTANT__;
  }
  function retrieveNS() {
    return ns;
  }
  stryNS_9fa48 = retrieveNS;
  return retrieveNS();
}
stryNS_9fa48();
function stryCov_9fa48() {
  var ns = stryNS_9fa48();
  var cov = ns.mutantCoverage || (ns.mutantCoverage = {
    static: {},
    perTest: {}
  });
  function cover() {
    var c = cov.static;
    if (ns.currentTestId) {
      c = cov.perTest[ns.currentTestId] = cov.perTest[ns.currentTestId] || {};
    }
    var a = arguments;
    for (var i = 0; i < a.length; i++) {
      c[a[i]] = (c[a[i]] || 0) + 1;
    }
  }
  stryCov_9fa48 = cover;
  cover.apply(null, arguments);
}
function stryMutAct_9fa48(id) {
  var ns = stryNS_9fa48();
  function isActive(id) {
    if (ns.activeMutant === id) {
      if (ns.hitCount !== void 0 && ++ns.hitCount > ns.hitLimit) {
        throw new Error('Stryker: Hit count limit reached (' + ns.hitCount + ')');
      }
      return true;
    }
    return false;
  }
  stryMutAct_9fa48 = isActive;
  return isActive(id);
}
function busquedaBinaria(lista, objetivo) {
  if (stryMutAct_9fa48("0")) {
    {}
  } else {
    stryCov_9fa48("0");
    let izquierda = 0;
    let derecha = stryMutAct_9fa48("1") ? lista.length + 1 : (stryCov_9fa48("1"), lista.length - 1);
    while (stryMutAct_9fa48("4") ? izquierda > derecha : stryMutAct_9fa48("3") ? izquierda < derecha : stryMutAct_9fa48("2") ? false : (stryCov_9fa48("2", "3", "4"), izquierda <= derecha)) {
      if (stryMutAct_9fa48("5")) {
        {}
      } else {
        stryCov_9fa48("5");
        const medio = Math.floor(stryMutAct_9fa48("6") ? (izquierda + derecha) * 2 : (stryCov_9fa48("6"), (stryMutAct_9fa48("7") ? izquierda - derecha : (stryCov_9fa48("7"), izquierda + derecha)) / 2));
        if (stryMutAct_9fa48("10") ? lista[medio] !== objetivo : stryMutAct_9fa48("9") ? false : stryMutAct_9fa48("8") ? true : (stryCov_9fa48("8", "9", "10"), lista[medio] === objetivo)) {
          if (stryMutAct_9fa48("11")) {
            {}
          } else {
            stryCov_9fa48("11");
            return medio;
          }
        }
        if (stryMutAct_9fa48("15") ? lista[medio] >= objetivo : stryMutAct_9fa48("14") ? lista[medio] <= objetivo : stryMutAct_9fa48("13") ? false : stryMutAct_9fa48("12") ? true : (stryCov_9fa48("12", "13", "14", "15"), lista[medio] < objetivo)) {
          if (stryMutAct_9fa48("16")) {
            {}
          } else {
            stryCov_9fa48("16");
            izquierda = stryMutAct_9fa48("17") ? medio - 1 : (stryCov_9fa48("17"), medio + 1);
          }
        } else {
          if (stryMutAct_9fa48("18")) {
            {}
          } else {
            stryCov_9fa48("18");
            derecha = stryMutAct_9fa48("19") ? medio + 1 : (stryCov_9fa48("19"), medio - 1);
          }
        }
      }
    }
    return stryMutAct_9fa48("20") ? +1 : (stryCov_9fa48("20"), -1);
  }
}
module.exports = busquedaBinaria;