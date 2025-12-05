let wasm;
export function __wbg_set_wasm(val) {
    wasm = val;
}

function getArrayF32FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getFloat32ArrayMemory0().subarray(ptr / 4, ptr / 4 + len);
}

function getArrayU8FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getUint8ArrayMemory0().subarray(ptr / 1, ptr / 1 + len);
}

let cachedFloat32ArrayMemory0 = null;
function getFloat32ArrayMemory0() {
    if (cachedFloat32ArrayMemory0 === null || cachedFloat32ArrayMemory0.byteLength === 0) {
        cachedFloat32ArrayMemory0 = new Float32Array(wasm.memory.buffer);
    }
    return cachedFloat32ArrayMemory0;
}

function getStringFromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return decodeText(ptr, len);
}

let cachedUint8ArrayMemory0 = null;
function getUint8ArrayMemory0() {
    if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) {
        cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
    }
    return cachedUint8ArrayMemory0;
}

function passArray8ToWasm0(arg, malloc) {
    const ptr = malloc(arg.length * 1, 1) >>> 0;
    getUint8ArrayMemory0().set(arg, ptr / 1);
    WASM_VECTOR_LEN = arg.length;
    return ptr;
}

let cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true, fatal: true });
cachedTextDecoder.decode();
const MAX_SAFARI_DECODE_BYTES = 2146435072;
let numBytesDecoded = 0;
function decodeText(ptr, len) {
    numBytesDecoded += len;
    if (numBytesDecoded >= MAX_SAFARI_DECODE_BYTES) {
        cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true, fatal: true });
        cachedTextDecoder.decode();
        numBytesDecoded = len;
    }
    return cachedTextDecoder.decode(getUint8ArrayMemory0().subarray(ptr, ptr + len));
}

let WASM_VECTOR_LEN = 0;

const BodyFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_body_free(ptr >>> 0, 1));

const PhysicsFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_physics_free(ptr >>> 0, 1));

const PhysicsBufferFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_physicsbuffer_free(ptr >>> 0, 1));

const PhysicsCollisionFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_physicscollision_free(ptr >>> 0, 1));

export class Body {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        BodyFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_body_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get x() {
        const ret = wasm.__wbg_get_body_x(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set x(arg0) {
        wasm.__wbg_set_body_x(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get y() {
        const ret = wasm.__wbg_get_body_y(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set y(arg0) {
        wasm.__wbg_set_body_y(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get vx() {
        const ret = wasm.__wbg_get_body_vx(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set vx(arg0) {
        wasm.__wbg_set_body_vx(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get vy() {
        const ret = wasm.__wbg_get_body_vy(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set vy(arg0) {
        wasm.__wbg_set_body_vy(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get radius() {
        const ret = wasm.__wbg_get_body_radius(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set radius(arg0) {
        wasm.__wbg_set_body_radius(this.__wbg_ptr, arg0);
    }
    /**
     * @returns {number}
     */
    get mass() {
        const ret = wasm.__wbg_get_body_mass(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set mass(arg0) {
        wasm.__wbg_set_body_mass(this.__wbg_ptr, arg0);
    }
}
if (Symbol.dispose) Body.prototype[Symbol.dispose] = Body.prototype.free;

export class Physics {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        PhysicsFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_physics_free(ptr, 0);
    }
    /**
     * @returns {Float32Array}
     */
    get_positions() {
        const ret = wasm.physics_get_positions(this.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {number} width
     * @param {number} height
     * @param {number} gravity
     */
    constructor(width, height, gravity) {
        const ret = wasm.physics_new(width, height, gravity);
        this.__wbg_ptr = ret >>> 0;
        PhysicsFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @param {number} dt
     */
    update(dt) {
        wasm.physics_update(this.__wbg_ptr, dt);
    }
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} vx
     * @param {number} vy
     * @param {number} radius
     * @param {number} mass
     */
    add_body(x, y, vx, vy, radius, mass) {
        wasm.physics_add_body(this.__wbg_ptr, x, y, vx, vy, radius, mass);
    }
}
if (Symbol.dispose) Physics.prototype[Symbol.dispose] = Physics.prototype.free;

export class PhysicsBuffer {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        PhysicsBufferFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_physicsbuffer_free(ptr, 0);
    }
    /**
     * @param {number} index
     * @param {number} radius
     */
    set_radius(index, radius) {
        wasm.physicsbuffer_set_radius(this.__wbg_ptr, index, radius);
    }
    /**
     * @param {number} g
     */
    set_gravity(g) {
        wasm.physicsbuffer_set_gravity(this.__wbg_ptr, g);
    }
    /**
     * Return a flat positions array: [x, y, radius, x, y, radius, ...]
     * @returns {Float32Array}
     */
    get_positions_array() {
        const ret = wasm.physicsbuffer_get_positions_array(this.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {number} width
     * @param {number} height
     * @param {number} gravity
     */
    constructor(width, height, gravity) {
        const ret = wasm.physics_new(width, height, gravity);
        this.__wbg_ptr = ret >>> 0;
        PhysicsBufferFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @param {number} dt
     */
    update(dt) {
        wasm.physicsbuffer_update(this.__wbg_ptr, dt);
    }
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} vx
     * @param {number} vy
     * @param {number} radius
     * @param {number} mass
     */
    add_body(x, y, vx, vy, radius, mass) {
        wasm.physicsbuffer_add_body(this.__wbg_ptr, x, y, vx, vy, radius, mass);
    }
}
if (Symbol.dispose) PhysicsBuffer.prototype[Symbol.dispose] = PhysicsBuffer.prototype.free;

export class PhysicsCollision {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        PhysicsCollisionFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_physicscollision_free(ptr, 0);
    }
    /**
     * @param {number} gravity
     */
    setGravity(gravity) {
        wasm.physicsbuffer_set_gravity(this.__wbg_ptr, gravity);
    }
    /**
     * @returns {Float32Array}
     */
    get_positions() {
        const ret = wasm.physicscollision_get_positions(this.__wbg_ptr);
        var v1 = getArrayF32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @param {number} width
     * @param {number} height
     * @param {number} gravity
     */
    constructor(width, height, gravity) {
        const ret = wasm.physics_new(width, height, gravity);
        this.__wbg_ptr = ret >>> 0;
        PhysicsCollisionFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @param {number} dt
     */
    update(dt) {
        wasm.physicscollision_update(this.__wbg_ptr, dt);
    }
    /**
     * @param {number} x
     * @param {number} y
     * @param {number} vx
     * @param {number} vy
     * @param {number} radius
     * @param {number} mass
     */
    add_body(x, y, vx, vy, radius, mass) {
        wasm.physicscollision_add_body(this.__wbg_ptr, x, y, vx, vy, radius, mass);
    }
}
if (Symbol.dispose) PhysicsCollision.prototype[Symbol.dispose] = PhysicsCollision.prototype.free;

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
 * @param {Uint8Array} data
 * @param {number} width
 * @param {number} height
 * @param {number} radius
 * @param {number} sigma_range
 */
export function bilateral_blur(data, width, height, radius, sigma_range) {
    var ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
    var len0 = WASM_VECTOR_LEN;
    wasm.bilateral_blur(ptr0, len0, data, width, height, radius, sigma_range);
}

/**
 * @param {Uint8Array} data
 * @param {number} width
 * @param {number} height
 * @param {number} radius
 */
export function box_blur(data, width, height, radius) {
    var ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
    var len0 = WASM_VECTOR_LEN;
    wasm.box_blur(ptr0, len0, data, width, height, radius);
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
 * @param {Uint8Array} data
 * @param {number} width
 * @param {number} height
 */
export function edge_sobel(data, width, height) {
    var ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
    var len0 = WASM_VECTOR_LEN;
    wasm.edge_sobel(ptr0, len0, data, width, height);
}

/**
 * @param {Uint8Array} data
 * @param {number} width
 * @param {number} height
 * @param {number} radius
 */
export function gaussian_blur(data, width, height, radius) {
    var ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
    var len0 = WASM_VECTOR_LEN;
    wasm.gaussian_blur(ptr0, len0, data, width, height, radius);
}

/**
 * @param {Uint8Array} data
 * @param {number} width
 * @param {number} height
 * @param {number} radius
 * @param {number} strength
 * @param {number} threshold
 */
export function glow_effect(data, width, height, radius, strength, threshold) {
    var ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
    var len0 = WASM_VECTOR_LEN;
    wasm.glow_effect(ptr0, len0, data, width, height, radius, strength, threshold);
}

/**
 * @param {Uint8Array} data
 */
export function grayscale(data) {
    var ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
    var len0 = WASM_VECTOR_LEN;
    wasm.grayscale(ptr0, len0, data);
}

/**
 * @param {Uint8Array} data
 * @param {number} width
 * @param {number} height
 * @param {number} length
 * @param {number} angle_deg
 */
export function motion_blur(data, width, height, length, angle_deg) {
    var ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
    var len0 = WASM_VECTOR_LEN;
    wasm.motion_blur(ptr0, len0, data, width, height, length, angle_deg);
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
 * @param {Uint8Array} data
 */
export function sepia(data) {
    var ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
    var len0 = WASM_VECTOR_LEN;
    wasm.sepia(ptr0, len0, data);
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

/**
 * @param {Uint8Array} data
 * @param {number} width
 * @param {number} height
 * @param {number} radius
 * @param {number} center_y
 * @param {number} band_half
 */
export function tilt_shift(data, width, height, radius, center_y, band_half) {
    var ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
    var len0 = WASM_VECTOR_LEN;
    wasm.tilt_shift(ptr0, len0, data, width, height, radius, center_y, band_half);
}

/**
 * @param {Uint8Array} data
 * @param {number} width
 * @param {number} height
 * @param {number} radius
 * @param {number} amount
 */
export function unsharp_mask(data, width, height, radius, amount) {
    var ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
    var len0 = WASM_VECTOR_LEN;
    wasm.unsharp_mask(ptr0, len0, data, width, height, radius, amount);
}

export function __wbg___wbindgen_copy_to_typed_array_db832bc4df7216c1(arg0, arg1, arg2) {
    new Uint8Array(arg2.buffer, arg2.byteOffset, arg2.byteLength).set(getArrayU8FromWasm0(arg0, arg1));
};

export function __wbg___wbindgen_throw_dd24417ed36fc46e(arg0, arg1) {
    throw new Error(getStringFromWasm0(arg0, arg1));
};

export function __wbindgen_init_externref_table() {
    const table = wasm.__wbindgen_externrefs;
    const offset = table.grow(4);
    table.set(0, undefined);
    table.set(offset + 0, undefined);
    table.set(offset + 1, null);
    table.set(offset + 2, true);
    table.set(offset + 3, false);
};
