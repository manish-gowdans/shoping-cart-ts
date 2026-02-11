export interface ITokenGenerator {
    /**
   * Generates a new authentication token (e.g., JWT).
   * @param payload The data to include in the token (e.g., user ID, email).
   * @returns A promise that resolves to the generated token string.
   */
    generate(payload: {
        id: string;
        email: string;
    }): Promise<string>;
}
//# sourceMappingURL=token-generator.interface.d.ts.map