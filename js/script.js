// 1. BANCO DE DADOS DAS ESCALAS
const bancoEscalas = {
    janeiro: [],
    fevereiro: [],
    marco: [],
    abril: [],
    maio: [
        { "dia": "01/05 (Sexta)", "horario": "18 horas", "equipe": "Gil", "observacao": "Missa semanal", "destaque": false },
        { "dia": "03/05 (Domingo)", "horario": "07 horas", "equipe": "Cristina", "observacao": "Missa da Manhã", "destaque": true },
        { "dia": "03/05 (Domingo)", "horario": "19 horas", "equipe": "Nova Canção", "observacao": "Missa da Noite", "destaque": true },
        { "dia": "04/05 (Segunda)", "horario": "19 horas", "equipe": "Stefany", "observacao": "Missa semanal", "destaque": false },
        { "dia": "05/05 (Terça)", "horario": "19 horas", "equipe": "Gil", "observacao": "Missa semanal", "destaque": false },
        { "dia": "08/05 (Sexta)", "horario": "19 horas", "equipe": "Sem equipe", "observacao": "-", "destaque": false },
        { "dia": "10/05 (Domingo)", "horario": "07 horas", "equipe": "Novo Ser", "observacao": "Missa da Manhã", "destaque": true },
        { "dia": "10/05 (Domingo)", "horario": "19 horas", "equipe": "Cora das Crianças", "observacao": "Missa da Noite", "destaque": true },
        { "dia": "11/05 (Segunda)", "horario": "19 horas", "equipe": "Gil", "observacao": "Missa semanal", "destaque": false },
        { "dia": "12/05 (Terça)", "horario": "19 horas", "equipe": "Nova Canção", "observacao": "Missa semanal", "destaque": false },
        { "dia": "15/05 (Sexta)", "horario": "19 horas", "equipe": "Providência Divina", "observacao": "Missa semanal", "destaque": false },
        { "dia": "17/05 (Domingo)", "horario": "07 horas", "equipe": "Adorarei", "observacao": "Missa da Manhã", "destaque": true },
        { "dia": "17/05 (Domingo)", "horario": "19 horas", "equipe": "Kairós", "observacao": "Missa da Noite", "destaque": true },
        { "dia": "18/05 (Segunda)", "horario": "19 horas", "equipe": "Pentecostes", "observacao": "Festa / Novena", "destaque": false },
        { "dia": "19/05 (Terça)", "horario": "19 horas", "equipe": "Pentecostes", "observacao": "Festa / Novena", "destaque": false },
        { "dia": "22/05 (Sexta)", "horario": "19 horas", "equipe": "Pentecostes", "observacao": "Festa / Novena", "destaque": false },
        { "dia": "24/05 (Domingo)", "horario": "07 horas", "equipe": "Paula", "observacao": "Missa da Manhã", "destaque": true },
        { "dia": "24/05 (Domingo)", "horario": "19 horas", "equipe": "Pentecostes", "observacao": "Solene de Pentecostes", "destaque": true },
        { "dia": "25/05 (Segunda)", "horario": "19 horas", "equipe": "Providência Divina", "observacao": "Missa semanal", "destaque": false },
        { "dia": "26/05 (Terça)", "horario": "19 horas", "equipe": "Nova Canção", "observacao": "Missa semanal", "destaque": false },
        { "dia": "29/05 (Sexta)", "horario": "19 horas", "equipe": "Gil", "observacao": "Missa semanal", "destaque": false },
        { "dia": "31/05 (Domingo)", "horario": "07 horas", "equipe": "Luiz Henrique", "observacao": "Missa da Manhã", "destaque": true },
        { "dia": "31/05 (Domingo)", "horario": "19 horas", "equipe": "Providência Divina", "observacao": "Missa da Noite", "destaque": true }
    ],
    junho: [
        { "dia": "1 (segunda)", "horario": "19 horas", "equipe": "Stefanie", "observacao": "Missa semanal", "destaque": false },
        { "dia": "2 (terça)", "horario": "19 horas", "equipe": "Providência Divina", "observacao": "Missa semanal", "destaque": false },
        { "dia": "4 (quinta)", "horario": "08 horas", "equipe": "Nova Canção", "observacao": "CORPUS CHRISTI", "destaque": true },
        { "dia": "5 (sexta)", "horario": "19 horas", "equipe": "Não Haverá", "observacao": "-", "destaque": false },
        { "dia": "7 (domingo)", "horario": "07 horas", "equipe": "Cristina", "observacao": "Missa da Manhã", "destaque": true },
        { "dia": "7 (domingo)", "horario": "19 horas", "equipe": "Coral das Crianças", "observacao": "Missa da Noite", "destaque": true },
        { "dia": "8 (segunda)", "horario": "19 horas", "equipe": "Não Haverá", "observacao": "-", "destaque": false },
        { "dia": "9 (terça)", "horario": "19 horas", "equipe": "Não Haverá", "observacao": "-", "destaque": false },
        { "dia": "12 (sexta)", "horario": "19 horas", "equipe": "Não Haverá", "observacao": "-", "destaque": false },
        { "dia": "14 (domingo)", "horario": "07 horas", "equipe": "Providência Divina", "observacao": "Missa da Manhã", "destaque": true },
        { "dia": "14 (domingo)", "horario": "19 horas", "equipe": "Novo Ser", "observacao": "Missa da Noite", "destaque": true },
        { "dia": "15 (segunda)", "horario": "19 horas", "equipe": "Providência Divina", "observacao": "Missa semanal", "destaque": false },
        { "dia": "16 (terça)", "horario": "19 horas", "equipe": "Nova Canção", "observacao": "Missa semanal", "destaque": false },
        { "dia": "19 (sexta)", "horario": "19 horas", "equipe": "Não Haverá", "observacao": "-", "destaque": false },
        { "dia": "21 (domingo)", "horario": "07 horas", "equipe": "Kairós", "observacao": "Missa da Manhã", "destaque": true },
        { "dia": "21 (domingo)", "horario": "19 horas", "equipe": "Adorarei", "observacao": "Missa da Noite", "destaque": true },
        { "dia": "22 (segunda)", "horario": "19 horas", "equipe": "Não Haverá", "observacao": "-", "destaque": false },
        { "dia": "23 (terça)", "horario": "19 horas", "equipe": "Não Haverá", "observacao": "-", "destaque": false },
        { "dia": "26 (sexta)", "horario": "19 horas", "equipe": "Não Haverá", "observacao": "-", "destaque": false },
        { "dia": "28 (domingo)", "horario": "07 horas", "equipe": "Totus Tuus Mariae", "observacao": "Missa da Manhã", "destaque": true },
        { "dia": "28 (domingo)", "horario": "19 horas", "equipe": "Nova Canção", "observacao": "Missa da Noite", "destaque": true },
        { "dia": "29 (segunda)", "horario": "19 horas", "equipe": "Não Haverá", "observacao": "-", "destaque": false },
        { "dia": "30 (terça)", "horario": "19 horas", "equipe": "Não Haverá", "observacao": "-", "destaque": false }
    ],
    julho: [
        { "dia": "03 (sexta)", "horario": "18 horas", "equipe": "Providência Divina", "observacao": "Missa semanal", "destaque": false },
        { "dia": "05 (domingo)", "horario": "07 horas", "equipe": "Cristina", "observacao": "Missa da Manhã", "destaque": true },
        { "dia": "05 (domingo)", "horario": "19 horas", "equipe": "Coral das Crianças", "observacao": "Missa da Noite", "destaque": true },
        { "dia": "06 (segunda)", "horario": "19 horas", "equipe": "Providência Divina", "observacao": "Missa semanal", "destaque": false },
        { "dia": "07 (terça)", "horario": "19 horas", "equipe": "Stefani", "observacao": "Missa semanal", "destaque": false },
        { "dia": "10 (sexta)", "horario": "19 horas", "equipe": "Sem Equipe", "observacao": "-", "destaque": false },
        { "dia": "12 (domingo)", "horario": "07 horas", "equipe": "Novo Ser", "observacao": "Missa da Manhã", "destaque": true },
        { "dia": "12 (domingo)", "horario": "19 horas", "equipe": "Nova Canção", "observacao": "Missa da Noite", "destaque": true },
        { "dia": "13 (segunda)", "horario": "19 horas", "equipe": "Sem Equipe", "observacao": "Missa semanal", "destaque": false },
        { "dia": "14 (terça)", "horario": "19 horas", "equipe": "Providência Divina", "observacao": "Missa semanal", "destaque": false },
        { "dia": "17 (sexta)", "horario": "19 horas", "equipe": "Sem Equipe", "observacao": "-", "destaque": false },
        { "dia": "19 (domingo)", "horario": "07 horas", "equipe": "Paula e Stefani", "observacao": "Missa da Manhã", "destaque": true },
        { "dia": "19 (domingo)", "horario": "19 horas", "equipe": "Providência Divina", "observacao": "Missa da Noite", "destaque": true },
        { "dia": "20 (segunda)", "horario": "19 horas", "equipe": "Gil", "observacao": "Missa semanal", "destaque": false },
        { "dia": "21 (terça)", "horario": "19 horas", "equipe": "Stefani", "observacao": "Missa semanal", "destaque": false },
        { "dia": "24 (sexta)", "horario": "19 horas", "equipe": "Providência", "observacao": "-", "destaque": false },
        { "dia": "26 (domingo)", "horario": "07 horas", "equipe": "Providência Divina", "observacao": "Missa da Manhã", "destaque": true },
        { "dia": "26 (domingo)", "horario": "19 horas", "equipe": "Novo Ser", "observacao": "Missa da Noite", "destaque": true },
        { "dia": "27 (segunda)", "horario": "19 horas", "equipe": "Gil", "observacao": "Missa semanal", "destaque": false },
        { "dia": "28 (terça)", "horario": "19 horas", "equipe": "Providência Divina", "observacao": "Missa semanal", "destaque": false },
        { "dia": "31 (sexta)", "horario": "19 horas", "equipe": "Sem equipe", "observacao": "-", "destaque": false }
    ],
    agosto: [
        { "dia": "02 (domingo)", "horario": "07 horas", "equipe": "Cristina", "observacao": "Missa da Manhã", "destaque": true },
        { "dia": "02 (domingo)", "horario": "19 horas", "equipe": "Providência Divina", "observacao": "Missa da Noite", "destaque": true },
        { "dia": "03 (segunda)", "horario": "19 horas", "equipe": "Sem equipe", "observacao": "Missa semanal", "destaque": false },
        { "dia": "04 (terça)", "horario": "19 horas", "equipe": "Stefani", "observacao": "Missa semanal", "destaque": false },
        { "dia": "07 (sexta)", "horario": "18h30", "equipe": "Gil", "observacao": "-", "destaque": false },
        { "dia": "09 (domingo)", "horario": "07 horas", "equipe": "Nova Canção", "observacao": "Missa da Manhã", "destaque": true },
        { "dia": "09 (domingo)", "horario": "19 horas", "equipe": "Coral das Crianças", "observacao": "Missa da Noite", "destaque": true },
        { "dia": "10 (segunda)", "horario": "19 horas", "equipe": "A Definir", "observacao": "Cerco de Jericó", "destaque": false },
        { "dia": "11 (terça)", "horario": "19 horas", "equipe": "A Definir", "observacao": "Cerco de Jericó", "destaque": false },
        { "dia": "12 (quarta)", "horario": "19 horas", "equipe": "A Definir", "observacao": "Cerco de Jericó", "destaque": false },
        { "dia": "13 (quinta)", "horario": "19 horas", "equipe": "A Definir", "observacao": "Cerco de Jericó", "destaque": false },
        { "dia": "14 (sexta)", "horario": "19 horas", "equipe": "A Definir", "observacao": "Cerco de Jericó", "destaque": false },
        { "dia": "15 (sábado)", "horario": "19 horas", "equipe": "A Definir", "observacao": "Cerco de Jericó", "destaque": false },
        { "dia": "16 (domingo)", "horario": "07 horas", "equipe": "Totus Tuus Mariae", "observacao": "Missa da Manhã - Cerco de Jericó", "destaque": true },
        { "dia": "16 (domingo)", "horario": "18 horas", "equipe": "A definir", "observacao": "Missa da Noite - Cerco de Jericó", "destaque": true },
        { "dia": "17 (segunda)", "horario": "19 horas", "equipe": "Gil", "observacao": "Missa semanal", "destaque": false },
        { "dia": "18 (terça)", "horario": "19 horas", "equipe": "Providência Divina", "observacao": "Missa semanal", "destaque": false },
        { "dia": "21 (sexta)", "horario": "19 horas", "equipe": "Sem equipe", "observacao": "-", "destaque": false },
        { "dia": "23 (domingo)", "horario": "07 horas", "equipe": "Kairós", "observacao": "Missa da Manhã - Cerco de Jericó", "destaque": true },
        { "dia": "23 (domingo)", "horario": "19 horas", "equipe": "Novo Ser", "observacao": "Missa da Noite - Cerco de Jericó", "destaque": true },
        { "dia": "24 (segunda)", "horario": "19 horas", "equipe": "Stefani", "observacao": "Missa semanal", "destaque": false },
        { "dia": "25 (terça)", "horario": "19 horas", "equipe": "Gil", "observacao": "Missa semanal", "destaque": false },
        { "dia": "28 (sexta)", "horario": "19 horas", "equipe": "A definir", "observacao": "-", "destaque": false },
        { "dia": "30 (domingo)", "horario": "07 horas", "equipe": "Providência Divina", "observacao": "Missa da Manhã", "destaque": true },
        { "dia": "30 (domingo)", "horario": "19 horas", "equipe": "Nova Canção", "observacao": "Missa da Noite", "destaque": true }
    ], 
    setembro: [
        { "dia": "01 (terça)", "horario": "19 horas", "equipe": "Stefani", "observacao": "Missa semanal", "destaque": false },
        { "dia": "04 (sexta)", "horario": "18h30", "equipe": "Cristina", "observacao": "-", "destaque": false },
        { "dia": "06 (domingo)", "horario": "07 horas", "equipe": "Cristina", "observacao": "Missa da Manhã", "destaque": true },
        { "dia": "06 (domingo)", "horario": "19 horas", "equipe": "Coral das Crianças", "observacao": "Missa da Noite", "destaque": true },
        { "dia": "07 (segunda)", "horario": "19 horas", "equipe": "Gil", "observacao": "Missa semanal", "destaque": false },
        { "dia": "08 (terça)", "horario": "19 horas", "equipe": "Elisângela", "observacao": "Missa semanal", "destaque": false },
        { "dia": "11 (sexta)", "horario": "19 horas", "equipe": "A Definir", "observacao": "-", "destaque": false },
        { "dia": "13 (domingo)", "horario": "07 horas", "equipe": "Providência Divina", "observacao": "Missa da Manhã", "destaque": true },
        { "dia": "13 (domingo)", "horario": "19 horas", "equipe": "Nova Canção", "observacao": "Missa da Noite", "destaque": true },
        { "dia": "14 (segunda)", "horario": "19 horas", "equipe": "Stefani", "observacao": "Missa semanal", "destaque": false },
        { "dia": "15 (terça)", "horario": "19 horas", "equipe": "Gil", "observacao": "Missa semanal", "destaque": false },
        { "dia": "18 (sexta)", "horario": "19 horas", "equipe": "Banda Israel", "observacao": "Novena São Vicente", "destaque": false },
        { "dia": "19 (sábado)", "horario": "19 horas", "equipe": "Eloisa", "observacao": "Novena São Vicente", "destaque": false },
        { "dia": "20 (domingo)", "horario": "07 horas", "equipe": "Não Haverá Missa", "observacao": "Missa da Manhã - Novena São Vicente", "destaque": true },
        { "dia": "20 (domingo)", "horario": "19 horas", "equipe": "Providência Divina", "observacao": "Missa da Noite - Novena São Vicente", "destaque": true },
        { "dia": "21 (segunda)", "horario": "19 horas", "equipe": "Nova Canção", "observacao": "Novena São Vicente", "destaque": false },
        { "dia": "22 (terça)", "horario": "19 horas", "equipe": "Damião", "observacao": "Novena São Vicente", "destaque": false },
        { "dia": "23 (quarta)", "horario": "19 horas", "equipe": "Cristina", "observacao": "Novena São Vicente", "destaque": false },
        { "dia": "24 (quinta)", "horario": "19 horas", "equipe": "Novo Ser", "observacao": "Novena São Vicente", "destaque": false },
        { "dia": "25 (sexta)", "horario": "19 horas", "equipe": "Kairós", "observacao": "Novena São Vicente", "destaque": false },
        { "dia": "26 (sábado)", "horario": "19 horas", "equipe": "Gustavo", "observacao": "Novena São Vicente", "destaque": false },
        { "dia": "27 (domingo)", "horario": "07 horas", "equipe": "Não Haverá Missa", "observacao": "Missa da Manhã - Novena São Vicente", "destaque": true },
        { "dia": "27 (domingo)", "horario": "19 horas", "equipe": "Magnifica", "observacao": "Missa da Noite - Novena São Vicente", "destaque": true },
        { "dia": "28 (segunda)", "horario": "19 horas", "equipe": "Stefani", "observacao": "Missa semanal", "destaque": false },
        { "dia": "29 (terça)", "horario": "19 horas", "equipe": "Gil", "observacao": "Missa semanal", "destaque": false }
    ],
    outubro: [
        { "dia": "02 (sexta)", "horario": "18h30", "equipe": "Cristina", "observacao": "-", "destaque": false },
        { "dia": "04 (domingo)", "horario": "07 horas", "equipe": "Cristina", "observacao": "Missa da Manhã", "destaque": true },
        { "dia": "04 (domingo)", "horario": "19 horas", "equipe": "Providência Divina", "observacao": "Missa da Noite", "destaque": true },
        { "dia": "05 (segunda)", "horario": "19 horas", "equipe": "Gil", "observacao": "Missa semanal", "destaque": false },
        { "dia": "06 (terça)", "horario": "19 horas", "equipe": "Gil", "observacao": "Missa semanal", "destaque": false },
        { "dia": "09 (sexta)", "horario": "19 horas", "equipe": "Gil", "observacao": "-", "destaque": false },
        { "dia": "11 (domingo)", "horario": "07 horas", "equipe": "Nova Canção", "observacao": "Missa da Manhã", "destaque": true },
        { "dia": "11 (domingo)", "horario": "19 horas", "equipe": "Novo Ser", "observacao": "Missa da Noite", "destaque": true },
        { "dia": "12 (segunda)", "horario": "19 horas", "equipe": "Coral das Crianças", "observacao": "Nossa Senhora Aparecida", "destaque": true },
        { "dia": "13 (terça)", "horario": "19 horas", "equipe": "Providência Divina", "observacao": "Missa semanal", "destaque": false },
        { "dia": "16 (sexta)", "horario": "19 horas", "equipe": "Stefani", "observacao": "-", "destaque": false },
        { "dia": "18 (domingo)", "horario": "07 horas", "equipe": "Providência Divina", "observacao": "Missa da Manhã", "destaque": true },
        { "dia": "18 (domingo)", "horario": "19 horas", "equipe": "Kairós", "observacao": "Missa da Noite", "destaque": true },
        { "dia": "19 (segunda)", "horario": "19 horas", "equipe": "Providência Divina", "observacao": "Missa semanal", "destaque": false },
        { "dia": "20 (terça)", "horario": "19 horas", "equipe": "Stefani", "observacao": "Missa semanal", "destaque": false },
        { "dia": "23 (sexta)", "horario": "19 horas", "equipe": "Gil", "observacao": "-", "destaque": false },
        { "dia": "25 (domingo)", "horario": "07 horas", "equipe": "Novo Ser", "observacao": "Missa da Manhã", "destaque": true },
        { "dia": "25 (domingo)", "horario": "19 horas", "equipe": "Nova Canção", "observacao": "Missa da Noite", "destaque": true },
        { "dia": "26 (segunda)", "horario": "19 horas", "equipe": "Stefani", "observacao": "Missa semanal", "destaque": false },
        { "dia": "27 (terça)", "horario": "19 horas", "equipe": "Providência Divina", "observacao": "Missa semanal", "destaque": false },
        { "dia": "30 (sexta)", "horario": "19 horas", "equipe": "Gil", "observacao": "-", "destaque": false }
    ], 
    novembro: [
        { "dia": "01 (domingo)", "horario": "07 horas", "equipe": "Cristina", "observacao": "Missa da Manhã", "destaque": true },
        { "dia": "01 (domingo)", "horario": "19 horas", "equipe": "Novo Ser", "observacao": "Missa da Noite", "destaque": true },
        { "dia": "02 (segunda)", "horario": "08 horas", "equipe": "Nova Canção", "observacao": "FINADOS (FIEIS DEFUNTOS)", "destaque": true },
        { "dia": "03 (terça)", "horario": "19 horas", "equipe": "Gil", "observacao": "Missa semanal", "destaque": false },
        { "dia": "06 (sexta)", "horario": "18 horas", "equipe": "Cristina", "observacao": "-", "destaque": false },
        { "dia": "08 (domingo)", "horario": "07 horas", "equipe": "Nova Canção", "observacao": "Missa da Manhã", "destaque": true },
        { "dia": "08 (domingo)", "horario": "19 horas", "equipe": "Coral das Crianças", "observacao": "Missa da Noite", "destaque": true },
        { "dia": "09 (segunda)", "horario": "19 horas", "equipe": "Gil", "observacao": "Missa semanal", "destaque": false },
        { "dia": "10 (terça)", "horario": "19 horas", "equipe": "Providência Divina", "observacao": "Missa semanal", "destaque": false },
        { "dia": "13 (sexta)", "horario": "19 horas", "equipe": "Gil", "observacao": "-", "destaque": false },
        { "dia": "15 (domingo)", "horario": "07 horas", "equipe": "Providência Divina", "observacao": "Missa da Manhã", "destaque": true },
        { "dia": "15 (domingo)", "horario": "19 horas", "equipe": "Kairós", "observacao": "Missa da Noite", "destaque": true },
        { "dia": "16 (segunda)", "horario": "19 horas", "equipe": "Providência Divina", "observacao": "Missa semanal", "destaque": false },
        { "dia": "17 (terça)", "horario": "19 horas", "equipe": "Stefani", "observacao": "Missa semanal", "destaque": false },
        { "dia": "20 (sexta)", "horario": "19 horas", "equipe": "Gil", "observacao": "-", "destaque": false },
        { "dia": "22 (domingo)", "horario": "07 horas", "equipe": "Cristina", "observacao": "Missa da Manhã", "destaque": true },
        { "dia": "22 (domingo)", "horario": "19 horas", "equipe": "Kairós", "observacao": "Missa da Noite", "destaque": true },
        { "dia": "23 (segunda)", "horario": "19 horas", "equipe": "Stefani", "observacao": "Missa semanal", "destaque": false },
        { "dia": "24 (terça)", "horario": "20 horas", "equipe": "Junior e Família", "observacao": "CRISMA DAS CAPELAS", "destaque": true },
        { "dia": "25 (quarta)", "horario": "20 horas", "equipe": "Banda Israel", "observacao": "CRISMA DA MATRIZ", "destaque": true },
        { "dia": "27 (sexta)", "horario": "19 horas", "equipe": "Gil", "observacao": "-", "destaque": false },
        { "dia": "29 (domingo)", "horario": "07 horas", "equipe": "Ana Luiza", "observacao": "Missa da Manhã - Encontro MECE", "destaque": true },
        { "dia": "29 (domingo)", "horario": "19 horas", "equipe": "Nova Canção", "observacao": "Missa da Noite", "destaque": true },
        { "dia": "30 (segunda)", "horario": "19 horas", "equipe": "Gil", "observacao": "Missa semanal", "destaque": false }
    ],
    dezembro: [
        { "dia": "01 (terça)", "horario": "19 horas", "equipe": "Stefani", "observacao": "Missa semanal", "destaque": false },
        { "dia": "04 (sexta)", "horario": "18h30", "equipe": "Cristina", "observacao": "-", "destaque": false },
        { "dia": "06 (domingo)", "horario": "07 horas", "equipe": "Cristina", "observacao": "Missa da Manhã", "destaque": true },
        { "dia": "06 (domingo)", "horario": "19 horas", "equipe": "Coral das Crianças", "observacao": "Missa da Noite", "destaque": true },
        { "dia": "07 (segunda)", "horario": "19 horas", "equipe": "Providência Divina", "observacao": "Missa semanal", "destaque": false },
        { "dia": "08 (terça)", "horario": "19 horas", "equipe": "Gil", "observacao": "Missa semanal", "destaque": false },
        { "dia": "11 (sexta)", "horario": "19 horas", "equipe": "Gil", "observacao": "-", "destaque": false },
        { "dia": "13 (domingo)", "horario": "07 horas", "equipe": "Nova Canção", "observacao": "Missa da Manhã", "destaque": true },
        { "dia": "13 (domingo)", "horario": "19 horas", "equipe": "Novo Ser", "observacao": "Missa da Noite", "destaque": true },
        { "dia": "14 (segunda)", "horario": "19 horas", "equipe": "Stefani", "observacao": "Missa semanal", "destaque": false },
        { "dia": "15 (terça)", "horario": "19 horas", "equipe": "Providência Divina", "observacao": "Missa semanal", "destaque": false },
        { "dia": "18 (sexta)", "horario": "19 horas", "equipe": "Gil", "observacao": "-", "destaque": false },
        { "dia": "20 (domingo)", "horario": "07 horas", "equipe": "Kairós", "observacao": "Missa da Manhã", "destaque": true },
        { "dia": "20 (domingo)", "horario": "19 horas", "equipe": "Providência", "observacao": "Missa da Noite", "destaque": true },
        { "dia": "21 (segunda)", "horario": "19 horas", "equipe": "Gil", "observacao": "Missa semanal", "destaque": false },
        { "dia": "22 (terça)", "horario": "19 horas", "equipe": "Stefani", "observacao": "Missa semanal", "destaque": false },
        { "dia": "24 (quinta)", "horario": "19 horas", "equipe": "Coral Crianças - Catedral", "observacao": "Natal", "destaque": true },
        { "dia": "25 (sexta)", "horario": "19 horas", "equipe": "Não haverá Missa", "observacao": "-", "destaque": false },
        { "dia": "27 (domingo)", "horario": "07 horas", "equipe": "Providência Divina", "observacao": "Missa da Manhã", "destaque": true },
        { "dia": "27 (domingo)", "horario": "19 horas", "equipe": "Nova Canção", "observacao": "Missa da Noite", "destaque": true },
        { "dia": "28 (segunda)", "horario": "19 horas", "equipe": "Gil", "observacao": "Missa semanal", "destaque": false },
        { "dia": "29 (terça)", "horario": "19 horas", "equipe": "Providência Divina", "observacao": "Missa da Família Dizimista", "destaque": false },
        { "dia": "31 (Quinta)", "horario": "19 horas", "equipe": "Novo Ser", "observacao": "Santa Maria Mãe de Deus", "destaque": true },
        { "dia": "01/01/27 (sexta)", "horario": "19 horas", "equipe": "Não Haverá Missa", "observacao": "Santa Maria Mãe de Deus", "destaque": true }
    ]
};

// Mapeamento para traduzir o número do sistema para a chave do nosso banco
const mesesChaves = [
    'janeiro', 'fevereiro', 'marco', 'abril', 'maio', 'junho',
    'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'
];

// 2. FUNÇÃO PARA CONTROLAR A RENDERIZAÇÃO E O VISUAL DOS BOTÕES
function mudarMes(mesSelecionado) {
    document.getElementById('tituloMes').innerText = `Escala de ${mesSelecionado}`;

    // Atualiza os botões do menu
    mesesChaves.forEach(mes => {
        const botao = document.getElementById(`btn-${mes}`);
        if (botao) {
            if (mes === mesSelecionado) {
                botao.className = "px-4 py-2.5 text-xs font-bold bg-red-900 text-white transition border-b-2 border-yellow-400";
            } else {
                botao.className = "px-4 py-2.5 text-xs font-bold text-red-200 hover:bg-red-900 hover:text-white transition border-b-2 border-transparent";
            }
        }
    });

    const cardsContainer = document.getElementById('cardsEscala');
    const tabelaContainer = document.getElementById('tabelaEscalas');
    const secaoVazia = document.getElementById('secaoVazia');
    const containerCards = document.getElementById('containerCards');
    const containerTabela = document.getElementById('containerTabela');

    cardsContainer.innerHTML = '';
    tabelaContainer.innerHTML = '';

    const dados = bancoEscalas[mesSelecionado] || [];

    if (dados.length === 0) {
        secaoVazia.classList.remove('hidden');
        containerCards.classList.add('hidden');
        containerTabela.classList.add('hidden');
        return;
    }

    secaoVazia.classList.add('hidden');
    containerCards.classList.remove('hidden');
    containerTabela.classList.remove('hidden');

    // --- PEGAR A DATA ATUAL DO COMPUTADOR ---
    const dataHoje = new Date();
    const diaAtual = dataHoje.getDate(); // Ex: 15, 20, 30...
    const numeroMesAtual = dataHoje.getMonth(); // 0 a 11
    const nomeMesAtual = mesesChaves[numeroMesAtual]; // 'maio', 'junho'...

    dados.forEach(item => {
        // Extrai o número do dia da escala
        const diaDaMissa = parseInt(item.dia.substring(0, 2));

        // Impede que datas do ano seguinte (ex: /27) sejam riscadas em dezembro
        const ehProximoAno = item.dia.includes('/27');

        // TESTE INTELIGENTE: A missa já passou? 
        const mesJaPassou = mesesChaves.indexOf(mesSelecionado) < numeroMesAtual;
        const diaJaPassouNoMesAtual = (mesSelecionado === nomeMesAtual && diaDaMissa < diaAtual);

        const missaConcluida = !ehProximoAno && (mesJaPassou || diaJaPassouNoMesAtual);

        // --- CLASSES VISUAIS BASEADAS NO STATUS ---
        const estiloCard = missaConcluida
            ? "bg-gray-100 text-gray-400 opacity-50 grayscale border border-gray-300"
            : (item.destaque ? "bg-white border border-yellow-400 shadow-xl" : "bg-white border border-gray-200 shadow-md");

        const estiloLinhaTabela = missaConcluida
            ? "bg-gray-100/70 text-gray-400 line-through opacity-60"
            : (item.destaque ? "bg-yellow-50/60 hover:bg-yellow-100/80" : "hover:bg-gray-50");

        const textoObservacao = missaConcluida
            ? `✔️ Celebrada | ${item.observacao}`
            : item.observacao;

        // --- GERAR CARDS ---
        if (item.destaque) {
            const card = document.createElement('div');
            card.className = `rounded-3xl overflow-hidden transition-all ${estiloCard}`;
            card.innerHTML = `
                <div class="${missaConcluida ? 'bg-gray-400' : 'bg-red-700'} text-white px-5 py-3 text-xs font-bold uppercase tracking-wider">
                    ${missaConcluida ? 'Missa Concluída' : (item.observacao || 'Destaque')}
                </div>
                <div class="p-5 space-y-4">
                    <div class="flex justify-between items-center">
                        <span class="text-base font-bold">${item.dia}</span>
                        <span class="${missaConcluida ? 'bg-gray-200 text-gray-500' : 'bg-red-100 text-red-800'} text-xs font-bold px-3 py-1 rounded-full">${item.horario}</span>
                    </div>
                    <p class="text-2xl font-black ${missaConcluida ? 'text-gray-400' : 'text-red-900'}">${item.equipe}</p>
                </div>
            `;
            cardsContainer.appendChild(card);
        }

        // --- GERAR LINHAS DA TABELA ---
        const linha = document.createElement('tr');
        linha.className = `border-t transition-colors ${estiloLinhaTabela}`;
        linha.innerHTML = `
            <td class="p-4 font-semibold">${item.dia}</td>
            <td class="p-4">
                <span class="${missaConcluida ? 'bg-gray-200 text-gray-400' : 'bg-gray-200 text-gray-800'} font-bold px-2 py-1 rounded text-xs">
                    ${item.horario}
                </span>
            </td>
            <td class="p-4 font-bold ${missaConcluida ? 'text-gray-400' : (item.equipe === 'Não Haverá' || item.equipe === 'Sem equipe' || item.equipe === 'Sem Equipe' ? 'text-gray-400 italic' : 'text-red-800')}">
                ${item.equipe}
            </td>
            <td class="p-4 italic text-sm ${missaConcluida ? 'text-gray-400 no-underline' : 'text-gray-600'}">
                ${textoObservacao}
            </td>
        `;
        tabelaContainer.appendChild(linha);
    });
}

// ==========================================
// 3. INICIALIZAÇÃO AUTOMÁTICA
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Pega o mês atual do relógio do dispositivo (0 = Janeiro, 9 = Outubro)
    const numeroMesAtual = new Date().getMonth();
    
    // 2. Converte para o nome do mês da nossa lista
    const mesAutomatico = mesesChaves[numeroMesAtual];
    
    // 3. Verifica se o mês tem escala e abre a aba correta
    if (bancoEscalas[mesAutomatico]) {
        mudarMes(mesAutomatico);
    } else {
        mudarMes('outubro'); // Mês padrão caso não encontre
    }
});

// ==========================================
// 4. ANIMAÇÃO DO CABEÇALHO 
// ==========================================
let encolhido = false;

window.addEventListener('scroll', () => {
    const container = document.getElementById('headerContainer');
    const foto = document.getElementById('fotoSanto');
    const subtitulo = document.getElementById('subtituloParoquia');
    const titulo = document.getElementById('tituloPastoral');
    const seloAno = document.getElementById('seloAno');
    const seloBingo = document.getElementById('btnSeloBingo'); // Puxa o botão do Bingo

    const topoDaTela = window.scrollY;

    if (topoDaTela > 70 && !encolhido) {
        encolhido = true;
        container.className = "max-w-7xl mx-auto px-6 flex flex-row items-center justify-between w-full transition-all duration-500 py-2";
        foto.className = "relative w-14 h-14 md:w-16 md:h-16 flex-shrink-0 transition-all duration-500 ease-in-out";
        subtitulo.className = "uppercase tracking-[2px] text-[9px] md:text-[10px] font-bold text-red-200 opacity-90 transition-all duration-500";
        titulo.className = "text-base md:text-xl font-black drop-shadow-md leading-tight transition-all duration-500";
        seloAno.className = "bg-white/10 px-4 py-2 rounded-xl text-xs md:text-sm font-bold border border-white/20 whitespace-nowrap transition-all duration-500 text-center w-full";
        if (seloBingo) seloBingo.className = "bg-white/10 px-4 py-2 rounded-xl text-xs md:text-sm font-bold border border-white/20 whitespace-nowrap transition-all duration-500 text-center hover:bg-white/20 text-yellow-300 flex items-center justify-center gap-2 cursor-pointer w-full";
    } 
    else if (topoDaTela < 20 && encolhido) {
        encolhido = false;
        container.className = "max-w-7xl mx-auto px-6 flex flex-row items-center justify-between w-full transition-all duration-500 py-10";
        foto.className = "relative w-32 h-32 md:w-48 md:h-48 flex-shrink-0 transition-all duration-500 ease-in-out";
        subtitulo.className = "uppercase tracking-[4px] md:tracking-[6px] text-xs md:text-sm font-bold text-red-200 opacity-90 transition-all duration-500";
        titulo.className = "text-2xl md:text-5xl lg:text-6xl font-black drop-shadow-xl leading-tight transition-all duration-500";
        seloAno.className = "bg-white/10 px-6 py-3 rounded-2xl text-sm md:text-xl font-bold border border-white/20 whitespace-nowrap transition-all duration-500 text-center w-full";
        if (seloBingo) seloBingo.className = "bg-white/10 px-6 py-3 rounded-2xl text-sm md:text-xl font-bold border border-white/20 whitespace-nowrap transition-all duration-500 text-center hover:bg-white/20 text-yellow-300 hover:text-yellow-100 flex items-center justify-center gap-2 cursor-pointer w-full";
    }
});


// ==========================================
// 5. FUNÇÕES DO MODAL DE JULHO E POPUP GERAL
// ==========================================
function mostrarAvisoJulho() {
    const modal = document.getElementById('modalAvisoJulho');
    const content = document.getElementById('modalAvisoJulhoContent');
    
    if (modal && content) {
        modal.classList.remove('hidden');
        
        // Pequeno atraso para a animação do Tailwind funcionar
        setTimeout(() => {
            content.classList.remove('scale-95');
            content.classList.add('scale-100');
        }, 10);
    }
}

function fecharAvisoJulho() {
    const modal = document.getElementById('modalAvisoJulho');
    const content = document.getElementById('modalAvisoJulhoContent');
    
    if (modal && content) {
        content.classList.remove('scale-100');
        content.classList.add('scale-95');
        
        // Espera a animação de encolher terminar antes de esconder de vez
        setTimeout(() => {
            modal.classList.add('hidden');
        }, 300); 
    }
}

function irParaJulho() {
    fecharAvisoJulho(); // Fecha o modal primeiro
    mudarMes('julho');  // Muda a escala lá atrás
}

// --- FUNÇÃO DO NOVO POPUP DE AVISO (BINGOS) ---
function fecharModal() {
    const modal = document.getElementById('modalAviso');
    if (modal) modal.classList.add('hidden');
}