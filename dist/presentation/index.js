"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//Main entry point
require("reflect-metadata");
const server_1 = require("./server");
const PORT = process.env.PORT || 3000;
server_1.app.listen(PORT, () => {
    console.log(`Server is running at port: ${PORT}`);
});
//# sourceMappingURL=index.js.map