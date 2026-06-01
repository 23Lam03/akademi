import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { storage } from '../utils/storage';
import { ROLES } from '../data/roles';

const AuthContext = createContext(null);

const MOCK_USERS = {
  'admin@akademi.vn': {
    id: 'admin001',
    email: 'admin@akademi.vn',
    password: '123456',
    fullName: 'Quản trị viên',
    role: ROLES.ADMIN,
    avatar: null,
  },
  'teacher@akademi.vn': {
    id: 'teacher001',
    email: 'teacher@akademi.vn',
    password: '123456',
    fullName: 'Nguyễn Văn Giáo Viên',
    role: ROLES.TEACHER,
    avatar: null,
  },
  'student@akademi.vn': {
    id: 'student001',
    email: 'student@akademi.vn',
    password: '123456',
    fullName: 'Trần Văn Học Sinh',
    role: ROLES.STUDENT,
    avatar: null,
  },
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = storage.get('user');
    if (storedUser) {
      setUser(storedUser);
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(async (email, password) => {
    setIsLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 500));

      const matchedUser = MOCK_USERS[email.toLowerCase().trim()];

      if (!matchedUser) {
        return { success: false, error: 'Email không tồn tại trong hệ thống' };
      }

      if (matchedUser.password !== password) {
        return { success: false, error: 'Mật khẩu không đúng' };
      }

      const { password: _, ...userData } = matchedUser;
      storage.set('user', userData);
      setUser(userData);
      return { success: true, user: userData };
    } catch (error) {
      return { success: false, error: 'Đã xảy ra lỗi khi đăng nhập' };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    storage.remove('user');
    setUser(null);
  }, []);

  const register = useCallback(async (formData) => {
    setIsLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 800));

      const storedUsers = storage.get('registeredUsers') || {};
      const emailKey = formData.email.toLowerCase().trim();

      if (MOCK_USERS[emailKey] || storedUsers[emailKey]) {
        return { success: false, error: 'Email đã được sử dụng' };
      }

      const newUser = {
        id: `user_${Date.now()}`,
        email: emailKey,
        password: formData.password,
        fullName: formData.fullName,
        phone: formData.phone || '',
        role: formData.role || ROLES.STUDENT,
        avatar: null,
        createdAt: new Date().toISOString(),
        address: '',
      };

      storedUsers[emailKey] = newUser;
      storage.set('registeredUsers', storedUsers);

      const { password: _, ...userData } = newUser;
      storage.set('user', userData);
      setUser(userData);

      return { success: true, user: userData };
    } catch (error) {
      return { success: false, error: 'Đã xảy ra lỗi khi đăng ký' };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const forgotPassword = useCallback(async (email) => {
    setIsLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 1000));

      const storedUsers = storage.get('registeredUsers') || {};
      const emailKey = email.toLowerCase().trim();

      if (!MOCK_USERS[emailKey] && !storedUsers[emailKey]) {
        return { success: false, error: 'Email không tồn tại trong hệ thống' };
      }

      return { success: true };
    } catch (error) {
      return { success: false, error: 'Đã xảy ra lỗi' };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const changePassword = useCallback(async (currentPassword, newPassword) => {
    const currentUser = storage.get('user');
    if (!currentUser) {
      return { success: false, error: 'Người dùng chưa đăng nhập' };
    }

    const storedUsers = storage.get('registeredUsers') || {};
    const allUsers = { ...MOCK_USERS, ...storedUsers };
    const userKey = Object.keys(allUsers).find((k) => allUsers[k].email === currentUser.email);

    if (!userKey || allUsers[userKey].password !== currentPassword) {
      return { success: false, error: 'Mật khẩu hiện tại không đúng' };
    }

    if (userKey in storedUsers) {
      storedUsers[userKey] = { ...storedUsers[userKey], password: newPassword };
      storage.set('registeredUsers', storedUsers);
    }

    return { success: true };
  }, []);

  const getCurrentUser = useCallback(() => {
    return storage.get('user');
  }, []);

  const updateProfile = useCallback(
    (updates) => {
      const updatedUser = { ...user, ...updates };
      storage.set('user', updatedUser);
      setUser(updatedUser);
      return updatedUser;
    },
    [user]
  );

  const hasPermission = useCallback(
    (permission) => {
      if (!user) return false;
      if (user.role === ROLES.ADMIN) return true;
      return false;
    },
    [user]
  );

  const value = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout,
    register,
    forgotPassword,
    changePassword,
    getCurrentUser,
    updateProfile,
    hasPermission,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
