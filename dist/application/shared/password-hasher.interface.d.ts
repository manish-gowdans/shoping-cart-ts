export interface IPasswordHasher {
    /**
    * Hashes a plaintext password.
    * @param password The plaintext password to hash.
    * @returns A promise that resolves to the hashed password.
    */
    hash(password: string): Promise<string>;
    /**
    * Compares a plaintext password with a hash.
    * @param password The plaintext password to check.
    * @param hash The hash to compare against.
    * @returns A promise that resolves to true if the password matches the hash, false otherwise.
    */
    compare(password: string, hash: string): Promise<boolean>;
}
//# sourceMappingURL=password-hasher.interface.d.ts.map