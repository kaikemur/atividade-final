import pg from 'pg';
import 'dotenv/config';
import pkg from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const { PrismaClient } = pkg;
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Resetando tabela de aluno...');

    // Remove todos os registros
    // await prisma.aluno.deleteMany();

    console.log('📦 Inserindo novos registros ao banco...');

    await prisma.aluno.createMany({
        data: [
            {
                nome: 'jose',
                turma: '2TDS1',
                materia: 'Desenvolvimento de sistemas',
                foto: 'https://previews.123rf.com/images/musman007/musman0072409/musman007240913780/265331108-young-man-expressing-deep-emotional-attachment-to-a-golden-object.avif',
            },
            {
                nome: 'maria',
                turma: '2TDS2',
                materia: 'Desenvolvimento de sistemas',
                foto: 'https://previews.123rf.com/images/ngilustrasi/ngilustrasi2408/ngilustrasi240800235/234599973-cartoon-of-a-person-standing-with-a-satisfied-expression.jpg',
            },
            { nome: 'nicole', turma: '2TDS1', materia: 'Desenvolvimento de sistemas', foto: '' },
            { nome: 'pedro', turma: '2TDS2', materia: 'Desenvolvimento de sistemas', foto: '' },
        ],
    });

    console.log('✅ Seed concluído!');
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
