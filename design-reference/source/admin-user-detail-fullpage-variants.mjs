import { makeDetailSpec } from "./admin-detail-not-found-variants.mjs";

export default makeDetailSpec({ kind: "user", active: "All users", pageTitle: "User Details", pageDescription: "View and manage user information", emptyTitle: "User not found", emptyDescription: "The user you're looking for doesn't exist or has been removed.", buttonLabel: "Go back" });

