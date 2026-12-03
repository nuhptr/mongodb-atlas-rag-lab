import { withDatabase } from "@setup/atlas-connection"

/**
 * Module 07: Security & Access Control inspection in TypeScript against MongoDB Atlas.
 * On MongoDB Atlas, users & custom roles are managed via Atlas UI ("Database Access")
 * or Atlas Admin API; `connectionStatus` lets your app verify its authenticated identity and roles.
 */
async function runSecurityExercise(): Promise<void> {
    await withDatabase(async (db) => {
        const status = await db.command({
            connectionStatus: 1,
            showPrivileges: false,
        })
        console.log(
            "Authenticated users:",
            status.authInfo?.authenticatedUsers ?? [],
        )
        console.log(
            "Assigned roles:",
            status.authInfo?.authenticatedUserRoles ?? [],
        )
    })
}

runSecurityExercise().catch((error: unknown) => {
    console.error("Module 07 failed:", error)
    process.exit(1)
})
