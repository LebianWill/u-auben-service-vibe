const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin', 'teacher', 'student'], default: 'student' },
  nom: { type: String, required: true },
  prenom: { type: String, required: true },
  matricule: { type: String, unique: true, sparse: true } // Used mainly for students/teachers
}, { timestamps: true });

userSchema.set('toJSON', {
  transform: (doc, ret) => { delete ret.password; return ret; }
});
userSchema.set('toObject', {
  transform: (doc, ret) => { delete ret.password; return ret; }
});

userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
