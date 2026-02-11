export declare abstract class Entity<T> {
    readonly _id: string;
    readonly props: T;
    constructor(props: T, id?: string);
    equals(object?: Entity<T>): boolean;
}
//# sourceMappingURL=entity.base.d.ts.map