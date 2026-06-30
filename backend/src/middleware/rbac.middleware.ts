import { Request, Response, NextFunction } from 'express';

type UserRole = 'admin' | 'it_officer' | 'dept_manager' | 'employee';

/**
 * Role-based access control middleware
 */
export const authorize = (...allowedRoles: UserRole[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({
        success: false,
        error: {
          code: 'AUTH_003',
          message: 'Authentication required',
        },
      });
      return;
    }

    const userRole = req.user.role as UserRole;

    if (!allowedRoles.includes(userRole)) {
      res.status(403).json({
        success: false,
        error: {
          code: 'AUTH_004',
          message: 'Insufficient permissions',
        },
      });
      return;
    }

    next();
  };
};

/**
 * Admin only middleware
 */
export const adminOnly = authorize('admin');

/**
 * IT Officer or Admin middleware
 */
export const itOfficerOrAdmin = authorize('admin', 'it_officer');

/**
 * Department Manager or Admin middleware
 */
export const deptManagerOrAdmin = authorize('admin', 'dept_manager');

/**
 * Any authenticated user middleware
 */
export const authenticated = (req: Request, res: Response, next: NextFunction): void => {
  if (!req.user) {
    res.status(401).json({
      success: false,
      error: {
        code: 'AUTH_003',
        message: 'Authentication required',
      },
    });
    return;
  }
  next();
};
