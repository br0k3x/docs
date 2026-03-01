# adding turnstile to your cobalt instance
1. open the **cloudflare dashboard** and sign in/sign up for an account.
2. select **application security > turnstile** under build
![1](../../static/cobalt-turnstile-1.png)
3. press **add widget**
![2](../../static/cobalt-turnstile-2.png)
4. enter any widget name (for example, cobalt)
![3](../../static/cobalt-turnstile-3.png)
5. add **frontends** you want it to work with
![4](../../static/cobalt-turnstile-4.png)
        warning: your instance will not work with any other frontend unless it is added here
6. select **invisible** widget mode
7. press **create**
# enabling turnstile on your cobalt instance
1. open your **configuration file/env file** or **docker-compose.yml** in any text editor of choice.
2. copy your **turnstile site key** & **secret key** and paste them as **TURNSTILE_SITEKEY** & **TURNSTILE_SECRET**.
```yml
environment:
    API_URL: "https://your-instance-url.here/"
    TURNSTILE_SITEKEY: "2x00000000000000000000BB" # use your key
    TURNSTILE_SECRET: "2x0000000000000000000000000000000AA" # use your key 
```
3. generate a JWT secret.
we recommend using an alphanumeric collection with a length of atleast 64 characters.
you can generate one using the command `pnpm -r token:jwt`.
4. **restart** your docker container/cobalt instance.
