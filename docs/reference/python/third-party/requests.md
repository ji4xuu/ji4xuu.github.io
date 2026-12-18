# Requests

Requests is a synchronous HTTP client library for interacting with web services and APIs.

## Quick Reference

| Syntax or API | Result |
| --- | --- |
| `requests.get(url, params=...)` | GET request with query parameters. |
| `requests.post(url, data=...)` | POST with form data or raw body. |
| `requests.post(url, json=...)` | POST with a JSON body. |
| `requests.put(url, json=...)` | PUT request. |
| `requests.request(method, url, ...)` | Generic HTTP request interface. |
| `headers={...}` | Custom request headers. |
| `timeout=10` | Specify connection and read timeout. |
| `timeout=(5, 10)` | Separate connection and read timeouts. |
| `requests.Session()` | Persistent client settings and cookies. |
| `r.status_code, r.headers, r.url` | Response metadata. |
| `r.text, r.content, r.json()` | Text, bytes, or parsed JSON response. |
| `r.raise_for_status()` | Raise an exception for HTTP errors. |
| `r.request` | Prepared request associated with the response. |
| `r.elapsed.total_seconds()` | Time elapsed until response headers arrive. |

## Request Parameters

| Argument | Location |
| --- | --- |
| `params={"q": "python"}` | URL query string. |
| `data={"name": "Ada"}` | Form-encoded request body. |
| `data=b"hello"` | Raw request body. |
| `json={"name": "Ada"}` | JSON request body. |
| `headers={"Accept": "application/json"}` | HTTP request headers. |

## Basic GET Request

```python
import requests

r = requests.get("https://example.com", timeout=10)

print(r.status_code)
print(r.text)
print(r.headers)
```

## Working with an API

The following examples assume a local test API is running.

```python
import requests

url = "http://127.0.0.1:8000/api/items"

# Query parameters
r = requests.get(url, params={"page": 1}, timeout=10)

# JSON request
r = requests.post(url, json={"name": "book"}, timeout=10)

# Form data
r = requests.post(url, data={"name": "book"}, timeout=10)

r.raise_for_status()
```

## Sessions

```python
import requests

with requests.Session() as s:
    s.headers.update({"Accept": "application/json"})

    r = s.get(
        "http://127.0.0.1:8000/api/items",
        timeout=10
    )

    r.raise_for_status()
    print(r.json())
```

Sessions preserve cookies and shared headers across requests and reuse connections where possible.

## Error Handling

```python
import requests

try:
    r = requests.get("https://example.com", timeout=10)
    r.raise_for_status()
except requests.exceptions.RequestException as e:
    print(e)
```

## Common Mistakes

- `params`, `data`, and `json` represent different request components.
- Requests has no default timeout.
- A timeout is not necessarily a total request-duration limit.
- `r.json()` may raise if the response is not valid JSON.
- Successful JSON parsing does not imply HTTP success.
- Use `r.content` for binary data and `r.text` for decoded text.
- Keep TLS verification enabled.
- Close sessions and streamed responses when finished.

## Related Topics

- [json](../standard-library/text-parsing-and-serialization/json.md)
- [Strings and Bytes](../core/strings-and-bytes.md)
- [Exception Handling](../core/exception-handling.md)

## References

- [Requests Quickstart](https://requests.readthedocs.io/en/latest/user/quickstart/)
- [Requests Advanced Usage](https://requests.readthedocs.io/en/latest/user/advanced/)
- [Requests API](https://requests.readthedocs.io/en/latest/api/)
