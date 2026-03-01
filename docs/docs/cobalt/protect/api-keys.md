# configuring api keys
1. create a file named **keys.json** following this schema and example:
```typescript
type KeyFileContents = Record<
    UUIDv4String,
    {
        name?: string,
        limit?: number | "unlimited",
        ips?: (CIDRString | IPString)[],
        userAgents?: string[],
        allowedServices?: "all" | string[],
    }
>;
```

note: if you are not using docker, move on to the examples to get an idea of what it should look like.  
2. expose the keys.json to the docker container
```yml
volumes:
    - ./keys.json:/keys.json:ro # ro - read-only
```
3. add a path to the keys.json file to the container's environment:
```yml
environment:
    # ... other variables here ...
    API_KEY_URL: "file:///keys.json"
```
4. restart your docker container.