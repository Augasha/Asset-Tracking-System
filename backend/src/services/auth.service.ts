import { PrismaClient, UserRole } from '@prisma/client';
import { JWTUtils, PasswordUtils } from '../utils';
import { AppError } from '../middleware';

const prisma = new PrismaClient();

export interface RegisterData {
  email: string;
  password: string;
  role?: UserRole;
  employeeId?: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export class AuthService {
  /**
   * Register a new user
   */
  static async register(data: RegisterData): Promise<{ user: any; tokens: AuthTokens }> {
    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (existingUser) {
      throw new AppError('User already exists', 400, 'AUTH_001');
    }

    // Validate password strength
    const passwordValidation = PasswordUtils.validateStrength(data.password);
    if (!passwordValidation.valid) {
      throw new AppError(
        `Password requirements not met: ${passwordValidation.errors.join(', ')}`,
        400,
        'VAL_001'
      );
    }

    // Hash password
    const passwordHash = await PasswordUtils.hash(data.password);

    // Create user
    const user = await prisma.user.create({
      data: {
        email: data.email,
        passwordHash,
        role: data.role || 'employee',
      },
      select: {
        id: true,
        email: true,
        role: true,
        isActive: true,
        createdAt: true,
      },
    });

    // Generate tokens
    const tokens = this.generateTokens(user.id, user.email, user.role);

    return { user, tokens };
  }

  /**
   * Login user
   */
  static async login(data: LoginData): Promise<{ user: any; tokens: AuthTokens }> {
    // Find user
    const user = await prisma.user.findUnique({
      where: { email: data.email },
      include: {
        employee: true,
      },
    });

    if (!user) {
      throw new AppError('Invalid credentials', 401, 'AUTH_001');
    }

    // Check if user is active
    if (!user.isActive) {
      throw new AppError('Account is deactivated', 401, 'AUTH_001');
    }

    // Verify password
    const isValidPassword = await PasswordUtils.compare(data.password, user.passwordHash);

    if (!isValidPassword) {
      throw new AppError('Invalid credentials', 401, 'AUTH_001');
    }

    // Update last login
    await prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    // Generate tokens
    const tokens = this.generateTokens(user.id, user.email, user.role);

    // Return user data without password
    const { passwordHash, ...userWithoutPassword } = user;

    return {
      user: {
        ...userWithoutPassword,
        employee: user.employee,
      },
      tokens,
    };
  }

  /**
   * Refresh access token
   */
  static async refreshToken(refreshToken: string): Promise<AuthTokens> {
    try {
      // Verify refresh token
      const decoded = JWTUtils.verifyRefreshToken(refreshToken);

      // Check if user still exists and is active
      const user = await prisma.user.findUnique({
        where: { id: decoded.userId },
      });

      if (!user || !user.isActive) {
        throw new AppError('User not found or inactive', 401, 'AUTH_002');
      }

      // Generate new tokens
      return this.generateTokens(user.id, user.email, user.role);
    } catch (error) {
      throw new AppError('Invalid refresh token', 401, 'AUTH_002');
    }
  }

  /**
   * Logout user (invalidate refresh token)
   * Note: In a production system, you would store refresh tokens in a database
   * and delete them on logout. For this implementation, we'll rely on token expiration.
   */
  static async logout(): Promise<void> {
    // In a production system, delete the refresh token from the database
    // For now, we just return success - the client should delete the tokens
  }

  /**
   * Get current user profile
   */
  static async getProfile(userId: string): Promise<any> {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        role: true,
        isActive: true,
        lastLoginAt: true,
        createdAt: true,
        employee: {
          select: {
            id: true,
            employeeId: true,
            fullName: true,
            departmentId: true,
            jobTitle: true,
            email: true,
            phone: true,
          },
        },
      },
    });

    if (!user) {
      throw new AppError('User not found', 404, 'AUTH_003');
    }

    return user;
  }

  /**
   * Change password
   */
  static async changePassword(
    userId: string,
    currentPassword: string,
    newPassword: string
  ): Promise<void> {
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new AppError('User not found', 404, 'AUTH_003');
    }

    // Verify current password
    const isValidPassword = await PasswordUtils.compare(currentPassword, user.passwordHash);

    if (!isValidPassword) {
      throw new AppError('Current password is incorrect', 400, 'VAL_001');
    }

    // Validate new password strength
    const passwordValidation = PasswordUtils.validateStrength(newPassword);
    if (!passwordValidation.valid) {
      throw new AppError(
        `Password requirements not met: ${passwordValidation.errors.join(', ')}`,
        400,
        'VAL_001'
      );
    }

    // Hash new password
    const newPasswordHash = await PasswordUtils.hash(newPassword);

    // Update password
    await prisma.user.update({
      where: { id: userId },
      data: { passwordHash: newPasswordHash },
    });
  }

  /**
   * Generate access and refresh tokens
   */
  private static generateTokens(userId: string, email: string, role: string): AuthTokens {
    const accessToken = JWTUtils.generateAccessToken({ userId, email, role });
    const refreshToken = JWTUtils.generateRefreshToken({ userId, email, role }, this.generateTokenId());

    return {
      accessToken,
      refreshToken,
    };
  }

  /**
   * Generate a unique token ID for refresh tokens
   * In production, this would be stored in a database to allow token revocation
   */
  private static generateTokenId(): string {
    return `${Date.now()}-${Math.random().toString(36).substring(2, 15)}`;
  }

  /**
   * Get user permissions based on role
   */
  static getPermissions(role: UserRole): string[] {
    const permissions: Record<UserRole, string[]> = {
      admin: [
        'users:read',
        'users:write',
        'users:delete',
        'devices:read',
        'devices:write',
        'devices:delete',
        'employees:read',
        'employees:write',
        'employees:delete',
        'departments:read',
        'departments:write',
        'departments:delete',
        'assignments:read',
        'assignments:write',
        'assignments:delete',
        'returns:read',
        'returns:write',
        'maintenance:read',
        'maintenance:write',
        'maintenance:delete',
        'reports:read',
        'reports:write',
        'audit:read',
        'settings:read',
        'settings:write',
      ],
      it_officer: [
        'devices:read',
        'devices:write',
        'devices:delete',
        'employees:read',
        'employees:write',
        'departments:read',
        'assignments:read',
        'assignments:write',
        'returns:read',
        'returns:write',
        'maintenance:read',
        'maintenance:write',
        'reports:read',
        'reports:write',
        'audit:read',
      ],
      dept_manager: [
        'devices:read',
        'employees:read',
        'departments:read',
        'assignments:read',
        'assignments:write',
        'returns:read',
        'reports:read',
      ],
      employee: [
        'devices:read',
        'assignments:read',
        'returns:write',
        'maintenance:write',
      ],
    };

    return permissions[role] || [];
  }
}
