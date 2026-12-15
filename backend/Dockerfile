FROM python:3.12-slim

WORKDIR /app

RUN useradd --create-home appuser



COPY requirement.txt .

RUN pip install -r requirement.txt

COPY --chown=appuser:appuser . .

USER appuser 

EXPOSE 5000

CMD [ "python","app.py" ]
