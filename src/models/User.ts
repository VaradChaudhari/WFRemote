import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
  },
  username: {
    type: String,
    unique: true,
    sparse: true,
    required: function requiredUsername(this: { role?: string }) {
      return this.role === 'admin' || this.role === 'super-admin';
    },
  },
  name: {
    type: String,
    required: false,
  },
  phone: {
    type: String,
  },
  address: {
    type: String,
  },
  photo: {
    type: String, // URL to photo
  },
  bio: {
    type: String,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ['user', 'admin', 'super-admin'],
    default: 'user',
  },
  otp: {
    type: String,
  },
  otpExpires: {
    type: Date,
  },
  otpPurpose: {
    type: String,
    enum: ['registration', 'password-reset'],
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
  adminPasswordPreview: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.User || mongoose.model('User', UserSchema);
