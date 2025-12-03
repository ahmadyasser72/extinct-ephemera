import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

import {
	AGAMA_LIST,
	JENIS_KELAMIN_LIST,
	PENDIDIKAN_TERAKHIR_LIST,
} from "../enum";

export const karyawan = sqliteTable("karyawan", {
	id: integer().primaryKey({ autoIncrement: true }),

	nama_lengkap: text().notNull(),
	nip: text().notNull().unique(),
	alamat: text().notNull(),
	jenis_kelamin: text({ enum: JENIS_KELAMIN_LIST }).notNull(),
	tanggal_lahir: text().notNull(),
	agama: text({ enum: AGAMA_LIST }).notNull(),
	foto: text(),
	pendidikan_terakhir: text({ enum: PENDIDIKAN_TERAKHIR_LIST }).notNull(),

	jabatan: text().notNull(),
	unit_dinas: text().notNull(),
	status_kepegawaian: text().notNull(),
	tanggal_masuk: text().notNull(),

	nomor_hp: text().notNull(),
	email_kantor: text().notNull().unique(),
	catatan: text(),
});
