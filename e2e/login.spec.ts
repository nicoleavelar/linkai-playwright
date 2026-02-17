import {test, expect} from '@playwright/test'

test('deve logar com sucesso', async ({page}) =>{
    const user = {
        username: 'papito',
        password: 'pwd123'
    }

    await page.goto('http://localhost:3000/login')

    await page.locator('#username').fill(user.username)
    await page.locator('#password').fill(user.password)

    await page.locator('button[type="submit"]').click()

    const titulo = page.locator('h1') //quando é pra buscar elemento nao precisa do await
    await expect (titulo).toContainText('Olá, papito!')

     //await page.waitForTimeout(3000)

// por que usar o playwright: performance, interface grafica, debug que os concorrentes nao tem. javascript puro
//sintaxe relativamente simples.
})