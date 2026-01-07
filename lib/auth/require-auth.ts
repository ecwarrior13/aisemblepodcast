import { createClient } from "@/lib/supabase/server";
import type { User } from "@supabase/supabase-js";

export class AuthError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "AuthError";
    }
}

export type AuthContext = {
    supabase: Awaited<ReturnType<typeof createClient>>;
    user: User;
};

/**
 * Require authentication and return the supabase client and user.
 * Throws AuthError if user is not authenticated.
 */
export async function requireAuth(): Promise<AuthContext> {
    const supabase = await createClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        throw new AuthError("You must be logged in to perform this action");
    }

    return { supabase, user };
}

/**
 * Get auth context without throwing - returns null if not authenticated
 */
export async function getAuthContext(): Promise<AuthContext | null> {
    const supabase = await createClient();
    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        return null;
    }

    return { supabase, user };
}
