"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const bcrypt = __importStar(require("bcryptjs"));
const users = [
    {
        id: 'u-001',
        name: 'Awa Diop',
        email: 'citizen@sunu.eco',
        role: 'citizen',
        passwordHash: bcrypt.hashSync('123456', 10),
    },
    {
        id: 'u-002',
        name: 'Mamadou Niane',
        email: 'agent@sunu.eco',
        role: 'agent',
        passwordHash: bcrypt.hashSync('123456', 10),
    },
    {
        id: 'u-003',
        name: 'Seynabou Fall',
        email: 'admin@sunu.eco',
        role: 'admin',
        passwordHash: bcrypt.hashSync('123456', 10),
    },
];
let AuthService = class AuthService {
    async register({ name, email, password, role = 'citizen' }) {
        const existing = users.find((user) => user.email === email.toLowerCase());
        if (existing) {
            throw new common_1.UnauthorizedException('Ce compte existe déjà.');
        }
        const user = {
            id: `u-${Date.now()}`,
            name,
            email: email.toLowerCase(),
            role,
            passwordHash: await bcrypt.hash(password, 10),
        };
        users.push(user);
        return {
            user: { id: user.id, name: user.name, email: user.email, role: user.role },
            token: `demo-jwt-${user.id}`,
        };
    }
    async login({ email, password }) {
        const user = users.find((entry) => entry.email === email.toLowerCase());
        if (!user) {
            throw new common_1.UnauthorizedException('Identifiants invalides');
        }
        const isValid = await bcrypt.compare(password, user.passwordHash);
        if (!isValid) {
            throw new common_1.UnauthorizedException('Identifiants invalides');
        }
        return {
            user: { id: user.id, name: user.name, email: user.email, role: user.role },
            token: `demo-jwt-${user.id}`,
        };
    }
    getDemoUsers() {
        return users.map(({ id, name, email, role }) => ({ id, name, email, role }));
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)()
], AuthService);
//# sourceMappingURL=auth.service.js.map