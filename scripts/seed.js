const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const MONGO_USER = 'mongodb://127.0.0.1:27017/user-service';
const MONGO_COURSE = 'mongodb://127.0.0.1:27018/course-service';
const MONGO_ENROLLMENT = 'mongodb://127.0.0.1:27019/enrollment-service';

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin', 'teacher', 'student'], default: 'student' },
  nom: { type: String, required: true },
  prenom: { type: String, required: true },
  matricule: { type: String, unique: true, sparse: true }
}, { timestamps: true });

const ueSchema = new mongoose.Schema({
  titre: { type: String, required: true },
  code: { type: String, required: true, unique: true },
  credits: { type: Number, required: true }
}, { timestamps: true });

const coursSchema = new mongoose.Schema({
  titre: { type: String, required: true },
  description: { type: String },
  enseignantId: { type: String, required: true },
  ueId: { type: mongoose.Schema.Types.ObjectId, ref: 'UE', required: true }
}, { timestamps: true });

const inscriptionSchema = new mongoose.Schema({
  etudiantId: { type: String, required: true },
  coursId: { type: String, required: true },
  dateInscription: { type: Date, default: Date.now },
  status: { type: String, enum: ['active', 'annulee'], default: 'active' }
}, { timestamps: true });

inscriptionSchema.index({ etudiantId: 1, coursId: 1 }, { unique: true });

const User = mongoose.model('User', userSchema);
const UE = mongoose.model('UE', ueSchema);
const Cours = mongoose.model('Cours', coursSchema);
const Inscription = mongoose.model('Inscription', inscriptionSchema);

async function seed() {
  try {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    const hashedTeacherPassword = await bcrypt.hash('teacher123', 10);
    const hashedStudentPassword = await bcrypt.hash('student123', 10);

    // Connect to user-service database
    await mongoose.connect(MONGO_USER);
    console.log('Connected to user-service DB');

    await User.deleteMany({});
    console.log('Cleared users');

    const admin = await User.create({
      email: 'admin@auben.bf',
      password: hashedPassword,
      role: 'admin',
      nom: 'Admin',
      prenom: 'Super',
      matricule: 'ADM-001'
    });
    console.log('Admin created:', admin.email);

    const teacher = await User.create({
      email: 'teacher@auben.bf',
      password: hashedTeacherPassword,
      role: 'teacher',
      nom: 'Nikiema',
      prenom: 'Wilfried',
      matricule: 'TCH-001'
    });
    console.log('Teacher created:', teacher.email);

    const student = await User.create({
      email: 'student@auben.bf',
      password: hashedStudentPassword,
      role: 'student',
      nom: 'Etudiant',
      prenom: 'Alpha',
      matricule: 'STU-001'
    });
    console.log('Student created:', student.email);

    const student2 = await User.create({
      email: 'student2@auben.bf',
      password: hashedStudentPassword,
      role: 'student',
      nom: 'Etudiant',
      prenom: 'Beta',
      matricule: 'STU-002'
    });
    console.log('Student 2 created:', student2.email);

    await mongoose.disconnect();
    console.log('Disconnected from user-service DB');

    // Connect to course-service database
    await mongoose.connect(MONGO_COURSE);
    console.log('Connected to course-service DB');

    await UE.deleteMany({});
    await Cours.deleteMany({});
    console.log('Cleared UEs and cours');

    const ue1 = await UE.create({
      titre: 'Programmation Web',
      code: 'PW',
      credits: 6
    });
    console.log('UE created:', ue1.titre);

    const ue2 = await UE.create({
      titre: 'Base de Données',
      code: 'BD',
      credits: 4
    });
    console.log('UE created:', ue2.titre);

    const ue3 = await UE.create({
      titre: 'Réseaux',
      code: 'RES',
      credits: 5
    });
    console.log('UE created:', ue3.titre);

    const cours1 = await Cours.create({
      titre: 'Introduction au Web',
      description: 'Cours introductif au développement web (HTML, CSS, JS)',
      enseignantId: teacher._id.toString(),
      ueId: ue1._id
    });
    console.log('Cours created:', cours1.titre);

    const cours2 = await Cours.create({
      titre: 'Node.js Avancé',
      description: 'Développement backend avec Node.js et Express',
      enseignantId: teacher._id.toString(),
      ueId: ue1._id
    });
    console.log('Cours created:', cours2.titre);

    const cours3 = await Cours.create({
      titre: 'SQL et NoSQL',
      description: 'Cours sur les bases de données relationnelles et non-relationnelles',
      enseignantId: teacher._id.toString(),
      ueId: ue2._id
    });
    console.log('Cours created:', cours3.titre);

    await mongoose.disconnect();
    console.log('Disconnected from course-service DB');

    // Connect to enrollment-service database
    await mongoose.connect(MONGO_ENROLLMENT);
    console.log('Connected to enrollment-service DB');

    await Inscription.deleteMany({});
    console.log('Cleared inscriptions');

    const inscription = await Inscription.create({
      etudiantId: student._id.toString(),
      coursId: cours1._id.toString(),
      status: 'active'
    });
    console.log('Inscription created:', inscription._id);

    const inscription2 = await Inscription.create({
      etudiantId: student._id.toString(),
      coursId: cours3._id.toString(),
      status: 'active'
    });
    console.log('Inscription 2 created:', inscription2._id);

    await mongoose.disconnect();
    console.log('Disconnected from enrollment-service DB');

    console.log('\n--- Seed completed successfully ---');
    console.log('Admin:    admin@auben.bf / admin123');
    console.log('Teacher:  teacher@auben.bf / teacher123');
    console.log('Student:  student@auben.bf / student123');
    console.log('Student2: student2@auben.bf / student123');
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err);
    process.exit(1);
  }
}

seed();
