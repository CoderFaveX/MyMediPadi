import { useAuth } from '@clerk/clerk-expo';

/**
 * Custom hook to handle authentication state and session management
 */
export function useAuthHelper() {
  const { signOut, isSignedIn } = useAuth();

  /**
   * Sign out and clear all sessions
   */
  const handleSignOut = async () => {
    try {
      await signOut();
      return { success: true };
    } catch (error) {
      console.error('Sign out error:', error);
      return { success: false, error };
    }
  };

  /**
   * Check if user is authenticated
   */
  const isAuthenticated = () => {
    return isSignedIn;
  };

  return {
    handleSignOut,
    isAuthenticated,
    isSignedIn,
  };
}
