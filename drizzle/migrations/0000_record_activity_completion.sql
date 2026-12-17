ALTER TABLE public.activities ADD COLUMN completed_at timestamptz;
UPDATE public.activities SET completed_at = COALESCE(updated_at, created_at, now()) WHERE status = 'finished';
CREATE OR REPLACE FUNCTION public.record_activity_completion() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  IF NEW.status = 'finished' THEN
    IF TG_OP = 'INSERT' THEN
      NEW.completed_at := now();
    ELSIF OLD.status IS DISTINCT FROM 'finished' THEN
      NEW.completed_at := now();
    ELSE
      NEW.completed_at := COALESCE(OLD.completed_at, now());
    END IF;
  ELSE
    NEW.completed_at := NULL;
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER record_activity_completion BEFORE INSERT OR UPDATE ON public.activities FOR EACH ROW EXECUTE FUNCTION public.record_activity_completion();