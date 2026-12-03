import React, {createContext, useContext, useMemo, useState} from 'react';

import {DEMO_USER} from '../data/user';
import {User} from '../data/types';

interface SessionContextValue {
  user: User | null;
  signIn: (email: string, name?: string) => void;
  signOut: () => void;
}

const SessionContext = createContext<SessionContextValue | null>(null);

/**
 * Demo session: there is no backend, so signing in just builds a local user.
 * The app starts signed in as the demo user.
 */
export const SessionProvider = ({children}: {children: React.ReactNode}) => {
  const [user, setUser] = useState<User | null>(DEMO_USER);

  const value = useMemo<SessionContextValue>(
    () => ({
      user,
      signIn: (email, name) =>
        setUser(
          email.toLowerCase() === DEMO_USER.email
            ? DEMO_USER
            : {
                name: name?.trim() || email.split('@')[0],
                email,
                homeCity: 'Buenos Aires, Argentina',
                memberSince: new Date().getFullYear(),
                stats: {trips: 0, countries: 0, reviews: 0},
              },
        ),
      signOut: () => setUser(null),
    }),
    [user],
  );

  return (
    <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
  );
};

export const useSession = () => {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error('useSession must be used inside SessionProvider');
  }
  return context;
};
