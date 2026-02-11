"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Entity = void 0;
const crypto_1 = require("crypto");
class Entity {
    _id;
    props;
    constructor(props, id) {
        this._id = id ?? (0, crypto_1.randomUUID)();
        this.props = props;
    }
    equals(object) {
        if (object == null || object == undefined)
            return false;
        if (this == object)
            return true;
        if (!(object instanceof Entity))
            return false;
        return this._id === object._id;
    }
}
exports.Entity = Entity;
//# sourceMappingURL=entity.base.js.map