import React, { useEffect } from 'react';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export function PrivacyPolicyPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <header className="bg-white border-b border-neutral-200 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2.5 group">
            <div className="bg-[#00a83e] p-1.5 rounded-lg group-hover:bg-[#008f34] transition-colors">
              <Sparkles className="w-5 h-5 text-white" />
            </div>

            <span className="font-sans font-black text-2xl tracking-tight text-[#0c1f22] uppercase">
              Ceruti
            </span>
          </Link>

          <Link
            to="/"
            className="flex items-center text-sm font-bold text-neutral-500 hover:text-[#0c1f22] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Link>
        </div>
      </header>

      <main className="flex-grow max-w-3xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-3xl shadow-sm border border-neutral-200 p-8 sm:p-12">
          <h1 className="text-3xl font-black text-[#0c1f22] mb-8">
            Política de Privacidade
          </h1>

          <div className="space-y-6 text-neutral-600 font-medium text-sm leading-relaxed">
            <p>
              A <strong>Ceruti</strong> valoriza a privacidade e a proteção
              dos seus dados pessoais. Esta Política de Privacidade foi
              elaborada considerando a Lei Geral de Proteção de Dados
              Pessoais (LGPD — Lei nº 13.709/2018) e dispõe sobre a coleta,
              utilização, tratamento, compartilhamento e armazenamento
              das informações dos usuários do nosso agente de inteligência
              de vendas (Ceruti AI), disponibilizado via WhatsApp, e da
              nossa plataforma online (Ceruti Dashboard).
            </p>

            {/* 1. Definições iniciais */}

            <h2 className="text-lg font-bold text-[#0c1f22] mt-6 mb-3">
              1. Definições Iniciais
            </h2>

            <p>
              Para fins desta Política, considera-se:
              <strong> Titular dos Dados:</strong> pessoa natural a quem
              se referem os dados pessoais que são objeto de tratamento;
              <strong> Controlador:</strong> Ceruti, quando responsável
              pelas decisões referentes ao tratamento de dados pessoais;
              <strong> Tratamento:</strong> toda operação realizada com
              dados pessoais.
            </p>

            {/* 2. Dados pessoais coletados */}

            <h2 className="text-lg font-bold text-[#0c1f22] mt-6 mb-3">
              2. Dados Pessoais Coletados
            </h2>

            <p>
              Coletamos e tratamos os dados necessários à prestação dos
              nossos serviços, conforme as bases legais aplicáveis
              previstas na LGPD.
            </p>

            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Dados Cadastrais e Profissionais:</strong> nome
                completo, e-mail, número do WhatsApp, CPF/CNPJ, cargo
                e informações da empresa.
              </li>

              <li>
                <strong>Dados de Pagamento:</strong> informações de
                faturamento processadas por provedores de pagamento
                terceirizados. Não armazenamos dados integrais de
                cartão de crédito em nossos servidores.
              </li>

              <li>
                <strong>Dados de Uso e Interação:</strong> mensagens
                de texto, áudio e metadados trocados com o nosso agente
                via WhatsApp, utilizados para interpretação de
                solicitações, identificação de intenções, geração de
                respostas e continuidade das interações.
              </li>

              <li>
                <strong>Dados de Integrações Autorizadas:</strong>{' '}
                informações provenientes de serviços externos conectados
                voluntariamente pelo usuário, incluindo o Google Calendar,
                conforme as permissões concedidas e as finalidades
                descritas nesta Política.
              </li>
            </ul>

            {/* 3. Finalidade e base legal */}

            <h2 className="text-lg font-bold text-[#0c1f22] mt-6 mb-3">
              3. Finalidade e Base Legal
            </h2>

            <p>
              De acordo com o art. 7º da LGPD, utilizamos os dados
              pessoais fundamentados nas seguintes bases legais,
              conforme aplicável:
            </p>

            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Execução de Contrato:</strong> fornecer os
                serviços contratados, disponibilizar funcionalidades
                de inteligência de vendas, gerenciamento comercial,
                CRM e integrações autorizadas.
              </li>

              <li>
                <strong>Legítimo Interesse:</strong> garantir a segurança,
                estabilidade, prevenção de fraudes e melhoria operacional
                dos serviços, respeitando os direitos e as expectativas
                legítimas dos titulares.
              </li>

              <li>
                <strong>Consentimento:</strong> quando aplicável, para
                tratamentos específicos que dependam da manifestação
                livre, informada e inequívoca do titular.
              </li>

              <li>
                <strong>Obrigação Legal:</strong> cumprimento de
                obrigações legais e regulatórias, incluindo a guarda
                de registros de acesso, quando exigida pelo Marco Civil
                da Internet (Lei nº 12.965/2014), e documentação fiscal.
              </li>
            </ul>

            {/* 4. Compartilhamento de dados */}

            <h2 className="text-lg font-bold text-[#0c1f22] mt-6 mb-3">
              4. Compartilhamento de Dados com Terceiros
            </h2>

            <p>
              Não comercializamos dados pessoais, listas de leads,
              conversas ou informações provenientes de integrações
              autorizadas para fins publicitários.
            </p>

            <p>
              Os dados poderão ser processados por prestadores de
              serviços necessários à operação da plataforma, observadas
              as finalidades descritas nesta Política e as obrigações
              aplicáveis de segurança e confidencialidade.
            </p>

            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Provedores de Inteligência Artificial:</strong>{' '}
                utilizamos a OpenAI API para processamento de linguagem
                natural, identificação de intenções, geração de respostas,
                transcrição e geração de áudio. Esses serviços são
                utilizados para inferência e execução das funcionalidades
                da aplicação, e não para treinamento de modelos
                generalizados de inteligência artificial.
              </li>

              <li>
                <strong>Provedores de Infraestrutura:</strong> serviços
                de hospedagem, armazenamento e infraestrutura necessários
                à disponibilidade e segurança da plataforma.
              </li>

              <li>
                <strong>Provedores de Comunicação:</strong> serviços
                responsáveis pela integração e comunicação com o WhatsApp.
              </li>

              <li>
                <strong>Provedores de Pagamento:</strong> serviços
                responsáveis pelo processamento de cobranças,
                pagamentos e informações de faturamento.
              </li>

              <li>
                <strong>Provedores de Integrações:</strong> serviços
                externos conectados mediante autorização do usuário,
                incluindo o Google Calendar.
              </li>
            </ul>

            {/* 5. Armazenamento e segurança */}

            <h2 className="text-lg font-bold text-[#0c1f22] mt-6 mb-3">
              5. Armazenamento e Segurança da Informação
            </h2>

            <p>
              A Ceruti adota medidas técnicas e administrativas
              destinadas a proteger os dados pessoais contra acessos
              não autorizados e situações acidentais ou ilícitas de
              destruição, perda, alteração ou comunicação.
            </p>

            <p>
              Essas medidas incluem controles de autenticação e
              autorização, isolamento de acesso entre organizações,
              comunicação por conexões criptografadas e proteção
              criptográfica dos tokens de integrações externas.
            </p>

            <p>
              Os dados são mantidos pelo período necessário ao
              cumprimento das finalidades descritas nesta Política,
              observadas as obrigações legais, regulatórias e
              contratuais aplicáveis.
            </p>

            {/* 6. Direitos do titular */}

            <h2 className="text-lg font-bold text-[#0c1f22] mt-6 mb-3">
              6. Direitos do Titular (Art. 18 da LGPD)
            </h2>

            <p>
              O titular tem direito de obter, mediante requisição,
              confirmação da existência de tratamento, acesso aos
              dados, correção de dados incompletos ou desatualizados,
              anonimização, bloqueio ou eliminação de dados
              desnecessários, informações sobre compartilhamento
              e revogação do consentimento, quando aplicável.
            </p>

            <p>
              Para exercer seus direitos, solicitar informações
              adicionais ou requerer a exclusão de dados pessoais,
              entre em contato com o encarregado pelo tratamento
              de dados pessoais ou com os canais oficiais de
              atendimento da Ceruti.
            </p>

            {/* 7. Integração com o Google Calendar */}

            <h2 className="text-lg font-bold text-[#0c1f22] mt-6 mb-3">
              7. Integração com o Google Calendar
            </h2>

            <p>
              O Ceruti Dashboard oferece uma integração opcional
              com o Google Calendar, permitindo que os usuários
              conectem suas contas Google mediante autorização
              por meio do protocolo OAuth 2.0.
            </p>

            <h3 className="font-bold text-[#0c1f22]">
              7.1. Dados acessados
            </h3>

            <p>
              Mediante autorização do usuário, a aplicação poderá
              acessar as seguintes informações:
            </p>

            <ul className="list-disc pl-5 space-y-2">
              <li>
                Informações básicas de identificação da conta Google,
                incluindo nome, endereço de e-mail e identificador
                da conta.
              </li>

              <li>
                Lista de calendários disponíveis para o usuário.
              </li>

              <li>
                Informações dos eventos dos calendários selecionados,
                incluindo títulos, descrições, datas, horários,
                fusos horários, localizações e demais informações
                necessárias à sincronização e ao gerenciamento
                dos compromissos.
              </li>

              <li>
                Identificadores técnicos e tokens de autorização
                necessários à manutenção da integração.
              </li>
            </ul>

            <h3 className="font-bold text-[#0c1f22]">
              7.2. Finalidades de utilização
            </h3>

            <p>
              As informações provenientes do Google Calendar são
              utilizadas exclusivamente para fornecer e manter
              funcionalidades autorizadas e disponibilizadas
              diretamente ao usuário, incluindo:
            </p>

            <ul className="list-disc pl-5 space-y-2">
              <li>
                Identificação da conta Google conectada.
              </li>

              <li>
                Seleção e sincronização dos calendários autorizados.
              </li>

              <li>
                Visualização e consulta de compromissos.
              </li>

              <li>
                Criação, atualização, reagendamento e exclusão de
                eventos em calendários pertencentes ao usuário,
                conforme as permissões concedidas.
              </li>

              <li>
                Assistência conversacional relacionada às
                funcionalidades autorizadas da aplicação.
              </li>
            </ul>

            <h3 className="font-bold text-[#0c1f22]">
              7.3. Processamento por inteligência artificial
            </h3>

            <p>
              As operações de consulta, sincronização e gerenciamento
              do Google Calendar são realizadas principalmente por
              serviços de aplicação e mecanismos de processamento
              determinístico.
            </p>

            <p>
              O assistente conversacional também utiliza um contexto
              limitado de interações recentes para compreender as
              solicitações dos usuários e manter a continuidade das
              conversas.
            </p>

            <p>
              Esse contexto poderá incluir interações anteriores
              relacionadas ao Google Calendar e ser processado
              pela OpenAI API para fins de inferência, interpretação
              de linguagem natural, identificação de intenções e
              prestação das funcionalidades autorizadas.
            </p>

            <p>
              <strong>
                Não utilizamos dados brutos, agregados, anonimizados
                ou derivados das APIs do Google para treinar, ajustar
                ou aprimorar modelos generalizados de inteligência
                artificial ou aprendizado de máquina.
              </strong>
            </p>

            <p>
              A Ceruti não utiliza os dados provenientes das APIs
              do Google para criação de conjuntos de dados de
              treinamento ou processos de fine-tuning de modelos
              generalizados.
            </p>

            <p>
              As configurações de compartilhamento de dados da
              organização OpenAI utilizada pela Ceruti são mantidas
              desativadas para o compartilhamento voluntário de
              entradas, saídas, feedback e dados de avaliação ou
              fine-tuning destinados ao treinamento de modelos.
            </p>

            <p>
              O processamento e a eventual retenção de informações
              pelo provedor de inteligência artificial estão sujeitos
              às políticas aplicáveis da OpenAI API.
            </p>

            <p>
              Mais informações sobre o tratamento de dados pela
              OpenAI API estão disponíveis em:
            </p>

            <a
              href="https://developers.openai.com/api/docs/guides/your-data"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00a83e] font-bold hover:underline break-words"
            >
              OpenAI — Data Controls and API Data Usage
            </a>

            <h3 className="font-bold text-[#0c1f22]">
              7.4. Compartilhamento e restrições de uso
            </h3>

            <p>
              Os dados provenientes das APIs do Google não são
              comercializados, utilizados para publicidade
              personalizada, publicidade direcionada ou transferidos
              a terceiros para finalidades incompatíveis com os
              requisitos de Uso Limitado (Limited Use).
            </p>

            <p>
              O compartilhamento desses dados com prestadores de
              serviços é limitado às informações necessárias para
              fornecer ou manter as funcionalidades autorizadas
              pelo usuário, observadas as exigências das políticas
              aplicáveis do Google.
            </p>

            <p>
              O acesso humano aos dados provenientes das APIs do
              Google é restrito às hipóteses permitidas pelas
              políticas aplicáveis do Google, incluindo situações
              de segurança, cumprimento de obrigações legais ou
              mediante autorização específica do usuário, quando
              exigida.
            </p>

            <h3 className="font-bold text-[#0c1f22]">
              7.5. Armazenamento e proteção dos dados do Google
            </h3>

            <p>
              As informações sincronizadas são armazenadas na
              infraestrutura da aplicação para disponibilização
              das funcionalidades autorizadas.
            </p>

            <p>
              Os tokens OAuth são protegidos por criptografia
              AES-256-GCM. O acesso às funcionalidades do calendário
              está sujeito a controles de autenticação, autorização
              e isolamento entre usuários e organizações.
            </p>

            <p>
              Os dados são mantidos pelo período necessário à
              prestação dos serviços autorizados, respeitadas
              as obrigações legais e os requisitos aplicáveis
              de retenção e exclusão.
            </p>

            <h3 className="font-bold text-[#0c1f22]">
              7.6. Revogação de acesso e exclusão de dados
            </h3>

            <p>
              O usuário poderá desconectar sua conta Google a
              qualquer momento por meio da seção de calendário
              do Ceruti Dashboard.
            </p>

            <p>
              Também é possível gerenciar ou revogar as permissões
              concedidas diretamente nas configurações da conta
              Google:
            </p>

            <a
              href="https://myaccount.google.com/connections"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00a83e] font-bold hover:underline break-words"
            >
              Gerenciar conexões da Conta Google
            </a>

            <p>
              Após a desconexão ou revogação das permissões, novas
              operações que dependam da autorização revogada não
              poderão ser realizadas sem uma nova autorização.
            </p>

            <p>
              O usuário poderá solicitar a exclusão das informações
              anteriormente sincronizadas por meio dos canais
              oficiais de atendimento da Ceruti, observadas as
              obrigações legais e as políticas aplicáveis do Google.
            </p>

            {/* 8. Google Limited Use */}

            <h2 className="text-lg font-bold text-[#0c1f22] mt-6 mb-3">
              8. Conformidade com os Requisitos de Uso Limitado
              do Google (Limited Use)
            </h2>

            <p>
              O uso e a transferência, pelo Ceruti Dashboard,
              de informações recebidas das APIs do Google
              respeitarão a Política de Dados do Usuário dos
              Serviços de API do Google e a Política de Dados
              do Usuário e de Desenvolvedores das APIs do
              Google Workspace, incluindo os requisitos de
              Uso Limitado (Limited Use).
            </p>

            <p>
              Os dados dos usuários do Google são utilizados
              exclusivamente para fornecer e manter funcionalidades
              autorizadas da aplicação, incluindo sincronização
              de calendários, visualização de compromissos,
              gerenciamento de eventos e assistência conversacional.
            </p>

            <p>
              Não utilizamos dados brutos, agregados, anonimizados
              ou derivados das APIs do Google para treinar, ajustar
              ou aprimorar modelos generalizados de inteligência
              artificial ou aprendizado de máquina.
            </p>

            <div
              lang="en"
              className="bg-gray-50 border border-neutral-200 rounded-xl p-5 space-y-3"
            >
              <p className="font-bold text-[#0c1f22]">
                Google Limited Use Disclosure
              </p>

              <p>
                Ceruti Dashboard's use and transfer of information
                received from Google APIs will adhere to the
                Google API Services User Data Policy and the
                Google Workspace API User Data and Developer
                Policy, including the Limited Use requirements.
              </p>

              <p>
                Google user data is used exclusively to provide
                and support authorized user-facing functionality,
                including calendar synchronization, schedule
                visualization, event management, and
                conversational assistance.
              </p>

              <p>
                We do not use raw, aggregated, anonymized, or
                derived Google user data to train, fine-tune,
                or improve foundational or generalized artificial
                intelligence or machine learning models.
              </p>
            </div>

            <p>
              As políticas oficiais do Google podem ser consultadas
              nos seguintes endereços:
            </p>

            <ul className="list-disc pl-5 space-y-2">
              <li>
                <a
                  href="https://developers.google.com/terms/api-services-user-data-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#00a83e] font-bold hover:underline"
                >
                  Google API Services User Data Policy
                </a>
              </li>

              <li>
                <a
                  href="https://developers.google.com/workspace/workspace-api-user-data-developer-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#00a83e] font-bold hover:underline"
                >
                  Google Workspace API User Data and Developer Policy
                </a>
              </li>
            </ul>

            <p className="mt-8 pt-6 border-t border-neutral-100 text-xs text-neutral-400">
              Última atualização: 14/12/2026
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
