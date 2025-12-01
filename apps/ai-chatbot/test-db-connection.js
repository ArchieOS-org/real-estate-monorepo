const postgres = require('postgres');

const passwordEncoded = '34761234Huntley%21';
const passwordRaw = '34761234Huntley!';
const projectRef = 'kukmshbkzlskyuacgzbo';

const configs = [
    {
        name: 'Pooler (US East 1) - Encoded Password',
        url: `postgresql://postgres.${projectRef}:${passwordEncoded}@aws-0-us-east-1.pooler.supabase.com:5432/postgres`
    },
    {
        name: 'Pooler (US East 1) - Raw Password',
        url: `postgresql://postgres.${projectRef}:${passwordRaw}@aws-0-us-east-1.pooler.supabase.com:5432/postgres`
    },
    {
        name: 'Direct - Encoded Password',
        url: `postgresql://postgres:${passwordEncoded}@db.${projectRef}.supabase.co:5432/postgres`
    },
    {
        name: 'Direct - Raw Password',
        url: `postgresql://postgres:${passwordRaw}@db.${projectRef}.supabase.co:5432/postgres`
    }
];

async function testConnection(config) {
    console.log(`Testing: ${config.name}`);
    console.log(`URL: ${config.url.replace(/:[^:@]+@/, ':****@')}`); // Hide password in logs
    
    const sql = postgres(config.url, { connect_timeout: 5 });
    
    try {
        const result = await sql`SELECT 1 as test`;
        console.log(`✅ Success! Result:`, result);
        return true;
    } catch (error) {
        console.log(`❌ Failed: ${error.message}`);
        return false;
    } finally {
        await sql.end();
    }
}

async function run() {
    for (const config of configs) {
        const success = await testConnection(config);
        if (success) {
            console.log(`\n🎉 Found working configuration: ${config.name}`);
            console.log(`Use this URL in your .env.local file.`);
            break;
        }
        console.log('---');
    }
}

run();

