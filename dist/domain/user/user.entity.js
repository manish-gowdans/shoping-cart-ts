"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserEntity = void 0;
const entity_base_1 = require("../shared/entity.base");
class UserEntity extends entity_base_1.Entity {
    constructor(props, id) {
        super(props, id);
    }
    static create(props, id) {
        if (!props.email) {
            throw new Error("email is required");
        }
        if (!props.passwordHash) {
            throw new Error("password is required");
        }
        return new UserEntity({
            ...props,
            createdAt: props.createdAt ?? new Date(),
            updatedAt: props.updatedAt ?? new Date()
        });
    }
    // --- Business Logic Methods ---
    // "Getter" for the email
    get email() {
        return this.props.email;
    }
    get passwordHash() {
        return this.props.passwordHash;
    }
    get fullName() {
        return `${this.props.firstName} ${this.props.lastName}`.trim();
    }
    //logic to update the password
    updatePassword(newPasswordHash) {
        this.props.passwordHash = newPasswordHash,
            this.props.updatedAt = new Date();
    }
}
exports.UserEntity = UserEntity;
//# sourceMappingURL=user.entity.js.map