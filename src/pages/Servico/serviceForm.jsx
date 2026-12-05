import { useEffect, useRef, useState } from "react";
import yup from "../../utils/yup";

import Input from "../../components/Input";
import Modal from "../../components/Modal";

import { toast } from "react-toastify";

import ButtonSubmit from "../../components/Buttons/ButtonSubmit";
import SelectBox from "../../components/Select";
import { getCentroCusto } from "../../services/centroCusto";
import { getOpcoesServico, saveServices } from "../../services/service";
import ClienteForm from "../CadastroBase/Perfil/Cliente/clienteForm";
import { Expand, FormGroup } from "./style";
import { getMetodoPagamento } from "../../services/metodoPagamento";

const schema = yup.object().shape({
  id_cliente_ser: yup.number().required().positive().integer(),
  id_funcionario_servico_ser: yup.number().required().positive().integer(),
  id_centro_custo_ser: yup.number().required().positive().integer(),
});

export default function ServiceForm({ service, onClose, onSaved, visible }) {
  const [form, setForm] = useState(service ?? {});
  const [formData, setFormData] = useState(service ?? {});
  const [error, setError] = useState({});
  const [loadingSubmit, setLoadingSubmit] = useState(false);
  const [loadingCentro, setLoadingCentro] = useState(true);
  const [loadingPagamento, setLoadingPagamento] = useState(true);
  const [loadingOpcoes, setLoadingOpcoes] = useState(false);
  const [modalCreateClientOpen, setModalCreateClientOpen] = useState(false);
  const formRef = useRef(form);
  formRef.current = form;
  const opcoesRequest = useRef(0);
  const opcoesCache = useRef({});

  function mapOpcoes(data) {
    return {
      servicesType: (data?.tipos ?? []).map(
        ({ id_servico_tipo_stp, des_servico_tipo_stp, vlr_servico_tipo_stp }) => ({
          value: id_servico_tipo_stp,
          label: des_servico_tipo_stp,
          custom: [
            {
              label: "Valor",
              column: "vlr_servico_tipo_stp",
              value: vlr_servico_tipo_stp,
              type: "number",
              mask: "currency",
            },
          ],
        })
      ),
      employees: (data?.funcionarios ?? []).map(
        ({ id_funcionario_tfu, desc_funcionario_tfu }) => ({
          value: id_funcionario_tfu,
          label: desc_funcionario_tfu,
        })
      ),
      clientes: (data?.clientes ?? []).map(
        ({
          id_cliente_cli,
          des_cliente_cli,
          documento_cliente_cli,
          telefone_cliente_cli,
        }) => ({
          value: id_cliente_cli,
          label: `${des_cliente_cli} - ${
            telefone_cliente_cli == ""
              ? documento_cliente_cli
              : telefone_cliente_cli
          }`,
        })
      ),
    };
  }

  async function carregarOpcoes(idCentro, { reset = true } = {}) {
    const requestId = ++opcoesRequest.current;
    if (reset) {
      setForm((prev) => ({
        ...prev,
        id_funcionario_servico_ser: [],
        id_cliente_ser: [],
        tipos_servico: [],
      }));
    }

    const cached = opcoesCache.current[idCentro];
    if (cached) {
      setFormData((current) => ({ ...current, ...cached }));
      setLoadingOpcoes(false);
      return;
    }

    setLoadingOpcoes(true);
    setFormData((current) => ({
      ...current,
      servicesType: [],
      employees: [],
      clientes: [],
    }));

    try {
      const data = await getOpcoesServico(idCentro);
      if (requestId !== opcoesRequest.current) return;
      const mapped = mapOpcoes(data);
      opcoesCache.current[idCentro] = mapped;
      setFormData((current) => ({ ...current, ...mapped }));
    } catch (error) {
      console.error("Erro ao buscar opções do centro de custo:", error);
      toast.error("Não foi possível carregar os dados do centro de custo.");
    } finally {
      if (requestId === opcoesRequest.current) setLoadingOpcoes(false);
    }
  }

  useEffect(() => {
    let active = true;

    getCentroCusto(false, 50)
      .then((centroCusto) => {
        if (!active) return;
        setFormData((current) => ({
          ...current,
          centroCusto: (centroCusto?.items ?? []).map(
            ({ id_centro_custo_cco, des_centro_custo_cco }) => ({
              value: id_centro_custo_cco,
              label: des_centro_custo_cco,
            })
          ),
        }));
      })
      .catch((error) => console.error("Erro ao buscar centros de custo:", error))
      .finally(() => {
        if (active) setLoadingCentro(false);
      });

    getMetodoPagamento()
      .then((metodosPagamento) => {
        if (!active) return;
        setFormData((current) => ({
          ...current,
          metodosPagamento: (metodosPagamento?.items ?? []).map(
            ({ id_metodo_pagamento_tmp, desc_metodo_pagamento_tmp }) => ({
              value: id_metodo_pagamento_tmp,
              label: desc_metodo_pagamento_tmp,
            })
          ),
        }));
      })
      .catch((error) => console.error("Erro ao buscar métodos de pagamento:", error))
      .finally(() => {
        if (active) setLoadingPagamento(false);
      });

    if (service?.id_centro_custo_ser) {
      carregarOpcoes(service.id_centro_custo_ser, { reset: false });
    }
    return () => {
      active = false;
    };
  }, []);

  function handleClienteCriado(novoCliente) {
    setModalCreateClientOpen(false);
    if (!novoCliente) {
      return;
    }
    setFormData((currentForm) => {
      const formData = currentForm;

      formData.clientes = [
        {
          value: novoCliente.id,
          label: `${novoCliente.des_cliente_cli} - ${
            !novoCliente.telefone_cliente_cli
              ? novoCliente.documento_cliente_cli
              : novoCliente.telefone_cliente_cli
          }`,
        },
      ];

      return formData;
    });
  }

  const handleChangeValue = (event) => {
    const inputName = (event.target.name ?? event.target).replace(/\[|\]/g, "");
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [inputName]: value }));

    if (inputName === "id_centro_custo_ser" && value) {
      carregarOpcoes(value);
    }
  };

  function toListRow(formState, saved) {
    const tipos = Array.isArray(formState.tipos_servico) ? formState.tipos_servico : [];
    const tiposServico = tipos.map((reg) => {
      const valor = parseInt(reg?.custom?.[0]?.value ?? reg?.vlr_tipo_servico_rst ?? 0, 10) || 0;
      return {
        id_servico_tipo_stp: reg.value ?? reg.id_servico_tipo_stp,
        des_servico_tipo_stp: reg.label ?? reg.des_servico_tipo_stp ?? "",
        vlr_tipo_servico_rst: valor,
      };
    });

    return {
      id_servico_ser: saved?.id_servico_ser ?? saved?.id ?? formState.id_servico_ser,
      txt_servico_ser: formState.txt_servico_ser ?? ".",
      vlr_servico_ser: tiposServico.reduce((sum, reg) => sum + reg.vlr_tipo_servico_rst, 0),
      created_at: saved?.created_at ?? formState.created_at ?? new Date().toISOString(),
      id_situacao_ser: saved?.id_situacao_ser ?? formState.id_situacao_ser ?? 1,
      materiais: Array.isArray(formState.materiais) ? formState.materiais : [],
      tipos_servico: tiposServico,
    };
  }

  const handleSubmit = async () => {
    setLoadingSubmit(true);
    let objError = {};
    setTimeout(async () => {
      const currentForm = formRef.current;
      try {
        await schema.validate(currentForm);
        const formFactory = {
          txt_servico_ser: ".",
          id_funcionario_servico_ser: null,
          id_centro_custo_ser: null,
          id_cliente_ser: null,
          materiais: [],
          tipos_servico: [],
        };
        const formData = { ...formFactory, ...currentForm };

        formData.tipos_servico = (formData.tipos_servico ?? []).map((reg) => {
          const regVlr = parseInt(reg.custom?.[0]?.value, 10);
          return {
            id_servico_tipo_stp: reg.value,
            vlr_tipo_servico_rst: regVlr || 0,
          };
        });

        const response = await saveServices(formData);
        if (!response.error) {
          const saved = response?.data?.service;
          toast.success("Serviço salvo!");
          if (onSaved) onSaved(toListRow(currentForm, saved));
          else onClose();
        } else {
          toast.error(response?.message?.message ?? response.error);
        }
      } catch (err) {
        if (err?.errors) {
          err.errors.forEach((e) => {
            const [inputError, ...error] = e.split(" ");
            objError = { ...objError, [inputError]: error.join(" ") };
          });
        } else {
          console.log(err);
        }
      } finally {
        setError(objError);
        setLoadingSubmit(false);
      }
    }, 0);
  };

  return (
    <Modal
      title={form.id_servico_ser ? "Edição" : "Cadastro"}
      onClose={onClose}
      visible={visible}
    >
      <FormGroup>
        <label>Centro de Custo</label>
        <SelectBox
          options={formData?.centroCusto ?? []}
          defaultValue={form?.id_centro_custo_ser ?? []}
          name="id_centro_custo_ser"
          onChange={handleChangeValue}
          error={error?.id_centro_custo_ser ?? false}
          limit={1}
          isLoading={loadingCentro}
        />
      </FormGroup>

      <FormGroup>
        <label>Funcionário</label>
        <SelectBox
          options={formData?.employees ?? []}
          defaultValue={form?.id_funcionario_servico_ser ?? []}
          name="id_funcionario_servico_ser"
          onChange={handleChangeValue}
          error={error?.id_funcionario_servico_ser ?? false}
          limit={1}
          isLoading={loadingOpcoes}
        />
      </FormGroup>

      <FormGroup>
        <label>Cliente</label>
        <SelectBox
          options={formData?.clientes ?? []}
          defaultValue={form?.id_cliente_ser ?? []}
          name="id_cliente_ser"
          onChange={handleChangeValue}
          error={error?.id_cliente_ser ?? false}
          limit={1}
          isLoading={loadingOpcoes}
        />
        {!formData?.id_cliente_ser && (
          <ButtonSubmit handleSubmit={() => setModalCreateClientOpen(true)}>
            Novo Cliente
          </ButtonSubmit>
        )}
      </FormGroup>

      <FormGroup>
        <label>Método de pagamento</label>
        <SelectBox
          options={formData.metodosPagamento ?? []}
          defaultValue={form?.id_metodo_pagamento_vda ?? []}
          name="id_metodo_pagamento_ser"
          onChange={handleChangeValue}
          error={""}
          limit={1}
          isLoading={loadingPagamento}
        />
      </FormGroup>

      <FormGroup>
        <label>Observação</label>
        <Input
          type={"text"}
          defaultValue={form?.txt_servico_ser ?? ""}
          name="txt_servico_ser"
          onChange={handleChangeValue}
          error={error?.txt_servico_ser ?? false}
        />
      </FormGroup>

      <FormGroup>
        <label>Serviços</label>
        <SelectBox
          options={formData.servicesType ?? []}
          defaultValue={form?.tipos_servico ?? []}
          name="tipos_servico[]"
          onChange={handleChangeValue}
          error={error?.tipo_servico ?? false}
          isLoading={loadingOpcoes}
        />
      </FormGroup>

      {modalCreateClientOpen && (
        <ClienteForm
          onClose={() => {
            setModalCreateClientOpen(false);
          }}
          visible={modalCreateClientOpen}
          refresh={function () {}}
          callback={handleClienteCriado}
        />
      )}
      <Expand>
        <ButtonSubmit handleSubmit={handleSubmit} loading={loadingSubmit}>
          Salvar
        </ButtonSubmit>
      </Expand>
    </Modal>
  );
}
