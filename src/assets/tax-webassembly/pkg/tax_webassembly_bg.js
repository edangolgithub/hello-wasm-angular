let wasm;
export function __wbg_set_wasm(val) {
    wasm = val;
}

/**
 * @param {number} left
 * @param {number} right
 * @returns {number}
 */
export function add(left, right) {
    const ret = wasm.add(left, right);
    return ret;
}

/**
 * @param {number} income
 * @returns {number}
 */
export function calculate_tax(income) {
    const ret = wasm.calculate_tax(income);
    return ret;
}

/**
 * @param {number} income
 * @returns {number}
 */
export function calculate_tax_percentage(income) {
    const ret = wasm.calculate_tax_percentage(income);
    return ret;
}

/**
 * @param {number} left
 * @param {number} right
 * @returns {number}
 */
export function divide(left, right) {
    const ret = wasm.divide(left, right);
    return ret;
}

/**
 * @param {number} left
 * @param {number} right
 * @returns {number}
 */
export function multiply(left, right) {
    const ret = wasm.multiply(left, right);
    return ret;
}

/**
 * @param {number} base
 * @param {number} exponent
 * @returns {number}
 */
export function power(base, exponent) {
    const ret = wasm.power(base, exponent);
    return ret;
}

/**
 * @param {number} left
 * @param {number} right
 * @returns {number}
 */
export function subtract(left, right) {
    const ret = wasm.subtract(left, right);
    return ret;
}

export function __wbindgen_init_externref_table() {
    const table = wasm.__wbindgen_externrefs;
    const offset = table.grow(4);
    table.set(0, undefined);
    table.set(offset + 0, undefined);
    table.set(offset + 1, null);
    table.set(offset + 2, true);
    table.set(offset + 3, false);
};
