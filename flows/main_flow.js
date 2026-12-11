const { expect } = require('@playwright/test');

async function mainFlow(page, vuContext, events, test) {

  const think = (page, min = 1500, max = 4000) => {
    page.waitForTimeout(min + Math.random() * (max - min));
  }

  const { step } = test;

  await step('goto_main_page', async () => {
    await page.goto('https://homologacao.educacaoigarassu.com.br/pre-matricula-digital/');
    await expect(page.locator('body')).toContainText('Boas-vindas!');
    await page.getByRole('button', { name: 'Entendi' }).click();
  });

  await step('start_registration_process', async () => {
    await page.locator('[data-test="btn-process-stage-card"]').click();
  });

  await step('fill_student_data', async () => {
    await page.getByRole('textbox', { name: 'Nome do(a) aluno(a)' }).click();
    await page.getByRole('textbox', { name: 'Nome do(a) aluno(a)' }).pressSequentially(vuContext.vars.nome_aluno, {delay: 80});
    await page.locator('div[name="student_date_of_birth"] input.form-control').click();
    await page.locator('div[name="student_date_of_birth"] input.form-control').pressSequentially(vuContext.vars.data_nascimento, {delay: 80});
    await think(page);
    await page.getByRole('button', { name: 'Prosseguir' }).click();
  });

  await step('fill_responsible_data', async () => {
    await page.locator('input[name="responsible_name"]').click();
    await page.locator('input[name="responsible_name"]').fill(vuContext.vars.nome_responsavel);
    await page.locator('div[name="responsible_date_of_birth"] input.form-control').click();
    await page.locator('div[name="responsible_date_of_birth"] input.form-control').pressSequentially(vuContext.vars.data_nascimento_responsavel, {delay: 80});
    await page.locator('input[name="responsible_cpf"]').click();
    await page.locator('input[name="responsible_cpf"]').pressSequentially(vuContext.vars.cpf_responsavel, {delay: 80});
    await page.locator('input[name="responsible_phone"]').click();
    await page.locator('input[name="responsible_phone"]').pressSequentially(vuContext.vars.telefone_responsavel, {delay: 80});
    await page.getByPlaceholder('Selecione uma opção').click();
    await page.getByRole('option', { name: 'Pai' }).click();
  });

  await step('fill_address_data', async () => {
    await page.locator('input[name="address.postalCode"]').click();
    await page.locator('input[name="address.postalCode"]').pressSequentially(vuContext.vars.cep, {delay: 80});
    await page.getByRole('button', { name: 'Buscar' }).click();
    await page.locator('input[name="address.number"]').click();
    await page.locator('input[name="address.number"]').pressSequentially(String(vuContext.vars.numero), {delay: 80});
    await page.getByRole('button', { name: 'Prosseguir' }).click();
    await page.waitForTimeout(3000);
    await page.getByRole('button', { name: 'Prosseguir' }).click();
  });

  await step('fill_educational_data', async () => {
    await page.locator('#vs2__combobox').getByPlaceholder('Selecione uma opção').click();
    await page.getByRole('option', { name: 'Pré-Escolar' }).click();
    await page.locator('#vs3__combobox').getByPlaceholder('Selecione uma opção').click();
    await page.getByRole('option', { name: 'Integral' }).click();
    await page.getByPlaceholder('Selecione uma opção').click();
    await page.getByRole('option', { name: 'ESCOLA DE EDUCAÇÃO INFANTIL' }).click();
    await page.getByRole('button', { name: 'Prosseguir' }).click();
  });

  await step('submit_registration', async () => {
    await page.getByText('Eu autorizo o uso e').click();
    await page.getByRole('checkbox', { name: 'Eu autorizo o uso e' }).check();
    await page.getByRole('button', { name: 'Prosseguir' }).click();
  })
}

module.exports = { mainFlow };