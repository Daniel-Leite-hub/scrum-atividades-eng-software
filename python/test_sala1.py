"""Testes automatizados das Atividades 06 a 12 — Scrum na Biblioteca (Sala 1).

Execução:
    python -m unittest discover -s python -v
"""

import unittest

from sala1 import (
    confirmar_reagendamento,
    filtrar_horarios,
    gerar_lembrete,
    reagendar,
)


class TestReagendamentoAtiv06a10(unittest.TestCase):
    def setUp(self):
        self.slots = {
            "10:00": "Ocupado (Ana)",
            "11:00": "Livre",
            "14:00": "Ocupado (Bruno)",
        }

    def test_falha_daily_quarta_10h_continua_ocupada(self):
        res = reagendar("10:00", "11:00", self.slots, corrigido=False)
        self.assertTrue(res["ok"])
        self.assertEqual(res["horario"], "11:00")
        self.assertEqual(self.slots["10:00"], "Ocupado (Ana)")

    def test_trocar_10h_para_11h_livre_corrigido(self):
        res = reagendar("10:00", "11:00", self.slots, corrigido=True)
        self.assertTrue(res["ok"])
        self.assertEqual(res["horario"], "11:00")
        self.assertEqual(self.slots["10:00"], "Livre")
        self.assertEqual(self.slots["11:00"], "Ocupado (Ana)")
        self.assertEqual(self.slots["14:00"], "Ocupado (Bruno)")

    def test_tentar_trocar_10h_para_14h_ocupado_preserva_reserva(self):
        res = reagendar("10:00", "14:00", self.slots, corrigido=True)
        self.assertFalse(res["ok"])
        self.assertEqual(res["horario"], "10:00")
        self.assertEqual(self.slots["10:00"], "Ocupado (Ana)")
        self.assertEqual(self.slots["11:00"], "Livre")
        self.assertEqual(self.slots["14:00"], "Ocupado (Bruno)")


class TestConfirmacaoPB01Ativ11(unittest.TestCase):
    def setUp(self):
        self.slots = {"10:00": "Ocupado (Ana)", "11:00": "Livre", "14:00": "Ocupado (Bruno)"}

    def test_antes_mensagem_generica_sem_data(self):
        res = confirmar_reagendamento("Sala 1", "10/11", "10:00", "11:00", self.slots, detalhada=False)
        self.assertEqual(res["mensagem"], "Reserva alterada")
        self.assertNotIn("10/11", res["mensagem"])

    def test_pb01_c1_exibe_sala_data_correta_e_horario(self):
        res = confirmar_reagendamento("Sala 1", "10/11", "10:00", "11:00", self.slots, detalhada=True)
        self.assertTrue(res["ok"])
        self.assertIn("Sala 1", res["mensagem"])
        self.assertIn("10/11", res["mensagem"])
        self.assertIn("11:00", res["mensagem"])
        self.assertNotIn("12/11", res["mensagem"])

    def test_pb01_c2_bloqueia_14h_e_mantem_10_11_10h(self):
        res = confirmar_reagendamento("Sala 1", "10/11", "10:00", "14:00", self.slots, detalhada=True)
        self.assertFalse(res["ok"])
        self.assertIn("10/11 · 10:00", res["mensagem"])


class TestFiltroPBFAtiv12(unittest.TestCase):
    def setUp(self):
        self.agenda = {
            "10/11": [
                {"hora": "10:00", "livre": False},
                {"hora": "11:00", "livre": True},
                {"hora": "14:00", "livre": False},
            ],
            "12/11": [
                {"hora": "10:00", "livre": False},
                {"hora": "11:00", "livre": False},
                {"hora": "14:00", "livre": False},
            ],
        }

    def test_ct_f01_filtrar_so_livres_em_10_11(self):
        res = filtrar_horarios(self.agenda, "10/11", so_livres=True)
        self.assertEqual([s["hora"] for s in res["itens"]], ["11:00"])

    def test_ct_f02_filtrar_em_12_11_sem_vagas(self):
        res = filtrar_horarios(self.agenda, "12/11", so_livres=True)
        self.assertEqual(res["itens"], [])
        self.assertEqual(res["mensagem"], "Nenhum horário livre nesta data")

    def test_ct_f03_voltar_lista_completa_em_10_11(self):
        res = filtrar_horarios(self.agenda, "10/11", so_livres=False)
        self.assertEqual([s["hora"] for s in res["itens"]], ["10:00", "11:00", "14:00"])


class TestLembretePBLAtiv12(unittest.TestCase):
    def test_ct_l01_envio_normal_sem_alteracao(self):
        envios = gerar_lembrete("sem_alteracao")
        self.assertEqual(len(envios), 1)
        self.assertIn("09:30", envios[0])
        self.assertIn("10:00", envios[0])

    def test_ct_l02_reproduz_falha_etapa4_envio_duplicado(self):
        envios = gerar_lembrete("reagendada", minutos_antes=130, corrigido=False)
        self.assertEqual(len(envios), 2)
        self.assertTrue(any("09:30" in e for e in envios))

    def test_ct_l02_troca_corrigida_cancela_envio_antigo(self):
        envios = gerar_lembrete("reagendada", minutos_antes=130, corrigido=True)
        self.assertEqual(len(envios), 1)
        self.assertFalse(any("09:30" in e for e in envios))
        self.assertIn("10:30", envios[0])

    def test_ct_l03_cancelamento_nao_envia_notificacao(self):
        envios = gerar_lembrete("cancelada")
        self.assertEqual(envios, [])

    def test_ct_l04_limite_exato_30_minutos(self):
        envios = gerar_lembrete("reagendada", minutos_antes=30, corrigido=True)
        self.assertEqual(len(envios), 1)
        self.assertIn("10:30", envios[0])
        self.assertFalse(any("11:30" in e for e in envios))

    def test_ct_l05_limite_29_minutos_envio_imediato(self):
        envios = gerar_lembrete("reagendada", minutos_antes=29, corrigido=True)
        self.assertEqual(len(envios), 1)
        self.assertIn("imediato", envios[0])
        self.assertIn("10:31", envios[0])
        self.assertFalse(any("11:30" in e for e in envios))


if __name__ == "__main__":
    unittest.main()
