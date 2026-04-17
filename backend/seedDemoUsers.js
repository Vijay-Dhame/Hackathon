require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./src/models/User');
const Company = require('./src/models/Company');

async function seedDemoUsers() {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const devpass = await bcrypt.hash('devpass', 10);

    // ─── Industry Demo User ───────────────────────────────────────────────────
    let industryUser = await User.findOne({ role: 'industry', 'company': { $exists: true, $ne: null } }).populate('company');
    if (!industryUser) {
        let company = await Company.findOne({ name: 'EcoTech Industries' });
        if (!company) {
            company = await Company.create({
                name: 'EcoTech Industries',
                sector: 'Manufacturing',
                state: 'Maharashtra',
                registrationNo: 'MH-2024-001',
                taxId: 'GSTIN123456789',
                annualCarbonBudget: 500,
            });
        }
        industryUser = await User.create({
            email: 'industry@ecochain.dev',
            password: devpass,
            role: 'industry',
            company: company._id,
            isActive: true,
        });
        company.adminUser = industryUser._id;
        await company.save();
        console.log('✅ Created industry demo user: industry@ecochain.dev / devpass');
    } else {
        console.log('ℹ️  Industry user already exists:', industryUser.email);
    }

    // ─── Government Demo User ─────────────────────────────────────────────────
    let govUser = await User.findOne({ role: 'government', 'governmentProfile.status': 'approved' });
    if (!govUser) {
        govUser = await User.create({
            email: 'gov@ecochain.dev',
            password: devpass,
            role: 'government',
            isActive: true,
            governmentProfile: {
                ministryName: 'Ministry of Environment',
                department: 'Carbon Compliance Division',
                jurisdiction: 'National',
                officerName: 'Rahul Sharma',
                designation: 'Senior Officer',
                serviceId: 'GOV-001',
                officialWebsite: 'https://moef.gov.in',
                officeAddress: 'New Delhi, India',
                identityDocumentCID: 'DEMO_CID',
                status: 'approved'
            }
        });
        console.log('✅ Created government demo user: gov@ecochain.dev / devpass');
    } else {
        console.log('ℹ️  Government user already exists:', govUser.email);
    }

    // ─── Auditor 1 Demo User ──────────────────────────────────────────────────
    let auditor1 = await User.findOne({ role: 'auditor', 'auditorProfile.status': 'approved' });
    if (!auditor1) {
        auditor1 = await User.create({
            email: 'auditor1@ecochain.dev',
            password: devpass,
            role: 'auditor',
            isActive: true,
            auditorProfile: {
                name: 'Priya Mehta',
                organization: 'IndependentAudit Corp',
                designation: 'Lead Auditor',
                licenseNumber: 'AUD-LIC-001',
                licenseDocumentCID: 'DEMO_CID',
                specialization: ['Manufacturing', 'Energy'],
                yearsExperience: 8,
                status: 'approved',
                currentAssignments: []
            }
        });
        console.log('✅ Created auditor1 demo user: auditor1@ecochain.dev / devpass');
    } else {
        console.log('ℹ️  Auditor1 already exists:', auditor1.email);
    }

    // ─── Auditor 2 Demo User ──────────────────────────────────────────────────
    let auditor2 = await User.findOne({ email: 'auditor2@ecochain.dev' });
    if (!auditor2) {
        auditor2 = await User.create({
            email: 'auditor2@ecochain.dev',
            password: devpass,
            role: 'auditor',
            isActive: true,
            auditorProfile: {
                name: 'Vikram Singh',
                organization: 'GlobalCompliance Co',
                designation: 'Senior Auditor',
                licenseNumber: 'AUD-LIC-002',
                licenseDocumentCID: 'DEMO_CID',
                specialization: ['Supply Chain', 'Logistics'],
                yearsExperience: 6,
                status: 'approved',
                currentAssignments: []
            }
        });
        console.log('✅ Created auditor2 demo user: auditor2@ecochain.dev / devpass');
    } else {
        console.log('ℹ️  Auditor2 already exists:', auditor2.email);
    }

    console.log('\n📋 Summary of demo credentials:');
    console.log('  Industry  : industry@ecochain.dev / devpass');
    console.log('  Government: gov@ecochain.dev / devpass');
    console.log('  Auditor 1 : auditor1@ecochain.dev / devpass');
    console.log('  Auditor 2 : auditor2@ecochain.dev / devpass');
    console.log('\n  Fast login shortcuts: dev@industry | dev@gov | dev@auditor (no password)');

    process.exit(0);
}

seedDemoUsers().catch(err => { console.error(err); process.exit(1); });
